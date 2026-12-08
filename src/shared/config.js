import { logger } from './logger.js';
import { SHARED_KEYWORDS } from './keywords.js';

function createDetection(keywordCategory, keywordSelectors, childSelectors = []) {
    return {
        keywordSelectors,
        keywords: SHARED_KEYWORDS[keywordCategory],
        childSelectors,
    };
}

function createProfile({ feedWrapper, postContainers, detection }) {
    return {
        feedWrapper: { ...feedWrapper },
        postContainers: [...postContainers],
        detection,
    };
}

const DEFAULT_FEED_WRAPPER = {
    newFeed: '[data-testid="mainFeed"]',
    desktop: '[class*="scaffold-finite-scroll"][class*="scaffold-finite-scroll--infinite"]',
    mobile: 'ol.feed-container',
};

/**
 * Generic container markers that LinkedIn also uses outside posts (nav bar, side rails, feed modules)
 */
export const GENERIC_POST_CONTAINERS = ['div[data-display-contents="true"]'];

const DEFAULT_POST_CONTAINERS = [
    'div[data-lazy-mount-id]',
    ...GENERIC_POST_CONTAINERS,
    '.ember-view.occludable-update',
    '[class*="ember-view"][class*="occludable-update"]',
    'div[class*="feed-shared-update-v2"][id*="ember"]',
    'article[data-id="main-feed-card"]',
    'div[data-view-tracking-scope*=\'transporterKeys":["sponsored"]\']',
    'div[data-view-tracking-scope*=\'transporterKeys":["default"]\']',
    'li.feed-item',
];

// `:has()` only landed in Firefox 121 / Chrome 105. Older browsers throw a
// SyntaxError on the whole selector, which would break detection entirely, so
// detect the capability and fall back to the `componentkey` exclusions only.
function supportsHasSelector() {
    if (typeof document === 'undefined' || typeof document.querySelector !== 'function') {
        // Background service worker: selectors are not used there.
        return true;
    }
    try {
        document.querySelector(':has(*)');
        return true;
    } catch {
        return false;
    }
}

const SUPPORTS_HAS = supportsHasSelector();

// Exclude post/commentary prose containers from keyword scanning.
// SDUI prose lives inside [data-testid="expandable-text-box"]; excluding it stops the
// substring fallback from matching keywords inside long prose (false positives).
const PROSE_EXCLUSION =
    ':not([componentkey^="feed-commentary"]):not([componentkey^="comment-commentary"])' +
    (SUPPORTS_HAS ? ':not(:has([data-testid="expandable-text-box"]))' : '');

export const CONFIG = {
    activeProfile: 'modern',
    profiles: {
        modern: createProfile({
            feedWrapper: DEFAULT_FEED_WRAPPER,
            postContainers: DEFAULT_POST_CONTAINERS,
            detection: {
                sponsored: createDetection(
                    'sponsored',
                    [
                        `p[componentkey]${PROSE_EXCLUSION}`,
                        `p[componentkey]${PROSE_EXCLUSION} > span`,
                        `p[class]${PROSE_EXCLUSION}`,
                        `p[class]${PROSE_EXCLUSION} > span`,
                    ],
                    ['article[data-sponsored-tracking-url]'],
                ),
                suggested: createDetection(
                    'suggested',
                    [
                        `p[componentkey]${PROSE_EXCLUSION}`,
                        `p[componentkey]${PROSE_EXCLUSION} > span`,
                    ],
                    [
                        'p[data-test-id="main-feed-card__header"]',
                        ...(SUPPORTS_HAS
                            ? [
                                  ':scope:not(:has(hr[role="presentation"])) h2 + div :is(button[componentkey^="auto-component-"], [role="button"][componentkey^="auto-component-"], [componentkey^="ConnectButtonstate:"])',
                              ]
                            : []),
                    ],
                ),
                recommended: createDetection('recommended', [`p[componentkey]${PROSE_EXCLUSION}`]),
            },
        }),
        legacy: createProfile({
            feedWrapper: DEFAULT_FEED_WRAPPER,
            postContainers: DEFAULT_POST_CONTAINERS,
            detection: {
                sponsored: createDetection('sponsored', [
                    'span[aria-hidden="true"]:not([class]):not([id])',
                    'span.text-color-text-low-emphasis',
                ]),
                suggested: createDetection('suggested', [
                    'span.update-components-header__text-view',
                ]),
                recommended: createDetection('recommended', [
                    'span.update-components-header__text-view',
                ]),
            },
        }),
    },
    DELAYS: {
        OBSERVER_RETRY: 32,
        MAX_OBSERVER_RETRIES: 15,
        NOTIFICATION: 300,
    },
    REVIEW_URLS: {
        chrome: 'https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh/reviews',
        firefox: 'https://addons.mozilla.org/en-US/firefox/addon/linkedin-sponsor-block/reviews/',
        userscript: 'https://greasyfork.org/fr/scripts/546877-linkedin-sponsor-block/feedback',
    },
    GITHUB_URL: 'https://github.com/Hogwai/LinkedinSponsorBlock',
    FEEDBACK_URL: 'https://tally.so/r/QKrO28',
    REVIEW_THRESHOLD_DAYS: 7,
};

export function getActiveProfile() {
    return CONFIG.profiles[CONFIG.activeProfile] || CONFIG.profiles.modern;
}

export function applyLayout(profileName) {
    const profile = CONFIG.profiles[profileName];
    if (!profile) {
        console.warn(`[LinkedinSponsorBlock] Unknown layout profile: ${profileName}`);
        return false;
    }

    CONFIG.activeProfile = profileName;
    logger.info(`Layout profile applied: ${profileName}`);
    return true;
}
