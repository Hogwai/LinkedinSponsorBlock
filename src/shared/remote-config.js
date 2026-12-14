import { CONFIG } from './config.js';
import { logger } from './logger.js';
import { normalizeKeyword } from './keywords.js';

// Set NO_REMOTE_CONFIG build env to bypass and use the embedded config only.
// The build injects `var __NO_REMOTE_CONFIG__ = true;` into the bundle.
const remoteConfigDisabled = typeof __NO_REMOTE_CONFIG__ !== 'undefined' && __NO_REMOTE_CONFIG__;

// The repository was renamed to drop the LINKEDIN mark, and raw.githubusercontent.com
// does not redirect renamed repositories. Keep the previous location as a fallback so
// builds published before the rename (and their `host_permissions`) keep working.
export const REMOTE_CONFIG_URLS = [
    'https://raw.githubusercontent.com/Hogwai/FeedSponsorBlock/main/remote-config.json',
    'https://raw.githubusercontent.com/Hogwai/LinkedinSponsorBlock/main/remote-config.json',
];
export const REMOTE_CONFIG_URL = REMOTE_CONFIG_URLS[0];
const STORAGE_KEY = 'lsb_remote_config';
const SUPPORTED_VERSION = 2;
const CATEGORIES = ['sponsored', 'suggested', 'recommended'];
// A remote config must never be able to hide the whole page or exhaust memory.
const MAX_SELECTORS_PER_LIST = 50;
const MAX_KEYWORDS_PER_CATEGORY = 2000;
// Bare type/universal selectors ("*", "div", "body"...) are rejected: they are
// valid CSS but would match the page itself instead of a post.
const BARE_TYPE_SELECTOR = /^[a-z][a-z0-9-]*$/i;
const UNIVERSAL_TOKEN = /(^|[\s>+~,(])\*/;

// Module-level state for deferred merge
let storedRemoteConfig = null;
let activeProfileName = null;

function isNonEmptyString(v) {
    return typeof v === 'string' && v.length > 0;
}

function isArrayOfNonEmptyStrings(v, allowEmpty = false) {
    return (
        Array.isArray(v) &&
        (allowEmpty || v.length > 0) &&
        v.every((item) => typeof item === 'string' && item.trim().length > 0)
    );
}

/**
 * Validates a CSS selector's syntax against the current DOM.
 * Returns true when the selector parses; it may legitimately match nothing.
 */
function isValidSelector(s) {
    try {
        document.querySelector(s);
        return true;
    } catch {
        return false;
    }
}

/**
 * Pure (DOM-free) guard against selectors that would match the page itself
 * (e.g. "*", "div", ":root", "div *"). Shared with the build-time validator.
 */
export function isSafeSelectorShape(selector) {
    const trimmed = selector.trim();
    if (BARE_TYPE_SELECTOR.test(trimmed)) return false;
    if (/^(html|body)(?![a-z0-9-])/i.test(trimmed)) return false;
    if (trimmed === ':root' || trimmed.startsWith(':root')) return false;
    if (UNIVERSAL_TOKEN.test(trimmed)) return false;
    return true;
}

/** Shape guard + CSS syntax check against the current DOM. */
function isSafeSelector(s) {
    return isSafeSelectorShape(s) && isValidSelector(s.trim());
}

function isValidFeedWrapperValue(v) {
    return v === null || (isNonEmptyString(v) && isSafeSelector(v));
}

function isValidProfile(profile) {
    if (!profile) return false;

    const fw = profile.feedWrapper;
    if (!fw) return false;
    if (!isValidFeedWrapperValue(fw.mobile)) return false;
    if (!isValidFeedWrapperValue(fw.desktop)) return false;
    if (!isValidFeedWrapperValue(fw.newFeed)) return false;

    if (!isArrayOfNonEmptyStrings(profile.postContainers)) return false;
    if (profile.postContainers.length > MAX_SELECTORS_PER_LIST) return false;
    if (!profile.postContainers.every(isSafeSelector)) return false;

    const det = profile.detection;
    if (!det) return false;

    for (const cat of CATEGORIES) {
        const entry = det[cat];
        if (!entry) return false;
        if (!isArrayOfNonEmptyStrings(entry.keywordSelectors)) return false;
        if (entry.keywordSelectors.length > MAX_SELECTORS_PER_LIST) return false;
        if (!entry.keywordSelectors.every(isSafeSelector)) return false;
        if (!isArrayOfNonEmptyStrings(entry.keywords)) return false;
        if (entry.keywords.length > MAX_KEYWORDS_PER_CATEGORY) return false;
        if (!isArrayOfNonEmptyStrings(entry.childSelectors, true)) return false;
        if (entry.childSelectors.length > MAX_SELECTORS_PER_LIST) return false;
        if (!entry.childSelectors.every(isSafeSelector)) return false;
    }

    return true;
}

function isValid(config) {
    if (!config || config.version !== SUPPORTED_VERSION) return false;
    if (!config.profiles || typeof config.profiles !== 'object') return false;

    for (const key of Object.keys(config.profiles)) {
        if (!isValidProfile(config.profiles[key])) return false;
    }

    return Object.keys(config.profiles).length > 0;
}

function mergeProfile(remote, profileName) {
    const profile = remote.profiles[profileName];
    if (!profile) return false;

    CONFIG.profiles[profileName] = {
        feedWrapper: {
            mobile: profile.feedWrapper.mobile,
            desktop: profile.feedWrapper.desktop,
            newFeed: profile.feedWrapper.newFeed,
        },
        postContainers: profile.postContainers,
        detection: Object.fromEntries(
            CATEGORIES.map((cat) => {
                const src = profile.detection[cat];
                return [
                    cat,
                    {
                        keywordSelectors: src.keywordSelectors,
                        keywords: new Set(src.keywords.map(normalizeKeyword)),
                        childSelectors: src.childSelectors,
                    },
                ];
            }),
        ),
    };
    return true;
}

export function applyRemoteOverrides(profileName) {
    if (remoteConfigDisabled) return;
    activeProfileName = profileName;
    if (storedRemoteConfig && isValid(storedRemoteConfig)) {
        if (mergeProfile(storedRemoteConfig, profileName)) {
            logger.info(`Remote config applied for profile: ${profileName}`);
        } else {
            logger.warn(`Remote config has no profile named: ${profileName}`);
        }
    }
}

async function fetchRemoteConfig(storage, fetcher) {
    try {
        const remote = await fetcher();
        if (!remote) {
            logger.warn('Remote config fetch returned no config');
            return;
        }
        if (!isValid(remote)) {
            logger.warn('Remote config fetch returned invalid config');
            return;
        }
        storedRemoteConfig = remote;
        if (activeProfileName) {
            if (!mergeProfile(remote, activeProfileName)) {
                logger.warn(`Remote config has no profile named: ${activeProfileName}`);
            }
        }
        await storage.set(STORAGE_KEY, remote);
        logger.info('Remote config fetched and applied');
    } catch (err) {
        logger.warn('Remote config fetch failed; using embedded config', err);
    }
}

export async function fetchRemoteConfigJSON() {
    let lastError = null;
    for (const url of REMOTE_CONFIG_URLS) {
        try {
            const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
            if (!response.ok) {
                logger.warn(`Remote config request failed with status ${response.status}`);
                continue;
            }
            return await response.json();
        } catch (err) {
            lastError = err;
            logger.warn(`Remote config request failed for ${url}`, err);
        }
    }
    // Surface transport/parse failures to the caller once every location failed;
    // HTTP error statuses stay a soft failure (null), as before.
    if (lastError) throw lastError;
    return null;
}

export async function applyRemoteConfig(storage, fetcher) {
    if (remoteConfigDisabled) return;
    // Phase 1: load cached config into memory
    try {
        const cached = await storage.get(STORAGE_KEY);
        if (isValid(cached)) {
            storedRemoteConfig = cached;
            if (activeProfileName) {
                if (!mergeProfile(cached, activeProfileName)) {
                    logger.warn(`Cached remote config has no profile named: ${activeProfileName}`);
                }
            }
        } else if (cached) {
            logger.warn('Cached remote config is invalid; using embedded config');
        }
    } catch (err) {
        logger.warn('Remote config cache read failed; using embedded config', err);
    }

    // Phase 2: fetch fresh config in background (fire-and-forget)
    fetchRemoteConfig(storage, fetcher);
}
