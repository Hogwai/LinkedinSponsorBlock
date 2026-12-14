import { readFileSync, readdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';
import { describe, expect, it } from 'vitest';
import { TRANSLATIONS } from '../src/shared/translations.js';

// The Chrome Web Store removed the item for using the LINKEDIN mark in its title.
// These guards keep the mark out of every user-facing name so the listing cannot
// regress. Using `linkedin.com` as a functional host reference stays allowed.
const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const LINKEDIN_MARK = /linkedin/i;
const OLD_BRAND = /linkedin\s*[-_ ]?sponsor\s*[-_ ]?block/i;

describe('branding', () => {
    it('keeps the LINKEDIN mark out of every localized extension name', () => {
        const localesDir = join(ROOT, 'static', 'shared', '_locales');
        for (const locale of readdirSync(localesDir)) {
            const messages = JSON.parse(
                readFileSync(join(localesDir, locale, 'messages.json'), 'utf8'),
            );
            expect(messages.extName.message, locale).not.toMatch(LINKEDIN_MARK);
        }
    });

    it('keeps the LINKEDIN mark out of every UI title', () => {
        for (const [locale, strings] of Object.entries(TRANSLATIONS)) {
            expect(strings.title, locale).not.toMatch(LINKEDIN_MARK);
        }
    });

    it('keeps the old brand out of the popup markup and the userscript banner', () => {
        const popup = readFileSync(join(ROOT, 'static', 'shared', 'popup.html'), 'utf8');
        const rollup = readFileSync(join(ROOT, 'rollup.config.js'), 'utf8');

        expect(popup).not.toMatch(OLD_BRAND);
        expect(rollup).not.toMatch(OLD_BRAND);
    });
});
