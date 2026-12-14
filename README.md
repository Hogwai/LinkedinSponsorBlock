# LinkedinSponsorBlock

> [!CAUTION]
> The Chrome extension has been reported for copyright infringement and is, as a result, unavailable. A renaming effort is currently underway.

**Clean up your Linkedin feed and see only what matters.**

Tired of sponsored posts, suggested content, or partner promotions cluttering your feed? **LinkedinSponsorBlock** automatically removes these "promotion" posts, giving you a cleaner, more productive Linkedin experience.

These posts look like regular updates but are labeled **"Promotion."** Even standard ad blockers often miss them, this extension catches and hides them silently.

> **Note:** LinkedIn frequently updates its layout and DOM structure, which can temporarily affect the extension's ability to detect and hide sponsored and suggested posts. If the extension stops working suddenly, it may be due to a LinkedIn update.
Please check for extension updates or report the issue on [GitHub](https://github.com/Hogwai/LinkedinSponsorBlock/issues) or [here](https://tally.so/r/QKrO28).

## Table of Contents

- [Preview](#preview)
- [Features](#features)
- [Installation](#-installation)
  - [Google Chrome & Chromium-based browsers](#-google-chrome--chromium-based-browsers)
  - [Firefox Extension](#-firefox-extension)
  - [Userscript (Violentmonkey or Tampermonkey)](#-userscript-violentmonkey-or-tampermonkey)
- [Detailed Installation Guide](#-detailed-installation-guide)
  - [Prerequisites](#prerequisites)
  - [Installing a userscript manager](#installing-a-userscript-manager)
  - [Installing the script](#installing-the-linkedinsponsorblock-script)
  - [Usage](#usage)
  - [Troubleshooting](#troubleshooting)
- [Support](#support)
- [License](#license)

## Preview

<details>
<summary><b>📸 Click to view screenshots</b></summary>

### Popup

| English | Français |
|:-------:|:--------:|
| ![Popup English](img/linkedin_sponsor_block_home_page_en.png) | ![Popup Français](img/linkedin_sponsor_block_home_page_fr.png) |

### Settings

| English | Français |
|:-------:|:--------:|
| ![Settings English](img/linkedin_sponsor_block_settings_en.png) | ![Settings Français](img/linkedin_sponsor_block_settings_fr.png) |

### Userscript

| English | Français |
|:-------:|:--------:|
| ![Userscript English](img/linkedin_sponsor_block_userscript_en.png) | ![Userscript Français](img/linkedin_sponsor_block_userscript_fr.png) |

</details>

## Features

- 🚫 **Automatic removal**:  Hides sponsored posts, suggested content, and partner promotions
- 📱 **Desktop & mobile**:  Works on both desktop and mobile versions of Linkedin (Firefox & userscript)
- 🌐 **Multilingual support**:  Works with all languages available on Linkedin
- 🌍 **Localized UI**:  Available in English, French, Spanish, Portuguese, German, Italian, Hindi, Arabic, Chinese and Japanese
- ⚡ **Lightweight & discreet**:  Runs in the background without slowing your browsing
- 💼 **Focused feed**:  Concentrate on the content that actually matters to you
- 📊 **Counter tracking**:  See how many posts have been blocked, with a per-category breakdown and a reset button
- ⚙️ **Customizable filters**:  Choose what to block (promoted, suggested, recommended or any combination)

Perfect for professionals, recruiters, or regular Linkedin users who want a more relevant and distraction-free feed.

---

## 📥 Installation

Choose your preferred installation method:

### 🌐 Google Chrome & Chromium-based browsers

Available on the [Chrome Web Store](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh) for Chrome and all Chromium-based browsers:

<a href="https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh" target="_blank"><img src="https://user-images.githubusercontent.com/585534/107280622-91a8ea80-6a26-11eb-8d07-77c548b28665.png" alt="Get Linkedin Sponsor Block for Chrome" height="60"></a>

[![Microsoft Edge](https://custom-icon-badges.demolab.com/badge/Microsoft%20Edge-2771D8?logo=edge-white&logoColor=white)](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh)
[![Brave](https://img.shields.io/badge/Brave-FB542B?logo=Brave&logoColor=white)](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh)
[![Vivaldi](https://img.shields.io/badge/Vivaldi-EF3939?logo=Vivaldi&logoColor=white)](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh)
[![Opera](https://img.shields.io/badge/Opera-FF1B2D?logo=Opera&logoColor=white)](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh)
[![Arc](https://img.shields.io/badge/Arc-FCBFBD?logo=arc&logoColor=000)](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh)

### 🦊 Firefox Extension

<a href="https://addons.mozilla.org/en-US/firefox/addon/linkedin-sponsor-block/" target="_blank"><img src="https://user-images.githubusercontent.com/585534/107280546-7b9b2a00-6a26-11eb-8f9f-f95932f4bfec.png" alt="Get Linkedin Sponsor Block for Firefox" height="60"></a>

### 🔧 Userscript (Violentmonkey or Tampermonkey)

<a href="https://greasyfork.org/fr/scripts/546877-linkedinsponsorblock" target="_blank"><img src="https://img.shields.io/badge/Install%20from-Greasyfork-990000?style=for-the-badge" alt="Install from Greasyfork"></a>

<a href="https://github.com/Hogwai/LinkedinSponsorBlock/releases/download/userscript-v1.2.21/LinkedinSponsorBlock.user.js" target="_blank"><img src="https://img.shields.io/badge/Install%20from-GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Install from GitHub"></a>

---

## 📖 Detailed Installation Guide

### Userscript Installation

#### Prerequisites

- A compatible web browser (Google Chrome, Firefox, Edge, etc.)
- A userscript manager: **[Violentmonkey](https://violentmonkey.github.io/get-it/)** or **[Tampermonkey](https://www.tampermonkey.net/)**

#### Installing a userscript manager

- **Tampermonkey**
  - Google Chrome: Go to the [Chrome Web Store](https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo) and click "Add to Chrome"
  - Firefox: Go to [Mozilla Add-ons](https://addons.mozilla.org/fr/firefox/addon/tampermonkey/) and click "Add to Firefox"
- **Violentmonkey**
  - Chrome and Chromium-based browsers: Go to the [Chrome Web Store](https://chromewebstore.google.com/detail/violentmonkey/jinjaccalgkegednnccohejagnlnfdag) and click "Add to Chrome"
  - Firefox: Go to [Mozilla Add-ons](https://addons.mozilla.org/firefox/addon/violentmonkey/) and click "Add to Firefox"
- **Other browsers**: Search for "Violentmonkey" or "Tampermonkey" in your browser's extension store.

#### Installing the LinkedinSponsorBlock script

##### From Greasyfork

- Go to the script page: [LinkedinSponsorBlock](https://greasyfork.org/fr/scripts/546877-linkedinsponsorblock)
- Click "Install this script" and confirm

##### From GitHub

- Click here: [LinkedinSponsorBlock.user.js](https://github.com/Hogwai/LinkedinSponsorBlock/releases/download/userscript-v1.2.21/LinkedinSponsorBlock.user.js) to install directly
- Or browse the userscript releases: [Releases](https://github.com/Hogwai/LinkedinSponsorBlock/releases?q=userscript&expanded=true)

##### Verify that the script is enabled

- In your userscript manager's dashboard, ensure that the `LinkedinSponsorBlock` script is enabled.

#### Usage

- Visit [linkedin.com/feed](https://www.linkedin.com/feed/)
- Logging is off by default. Enable **Enable simple logging** (or **Enable detailed logging**) in the floating panel, then open the browser console (`F12` > Console) to see per-post decisions.
- Open the floating panel and enable **Hide floating icon** to keep the icon hidden across LinkedIn pages and browser sessions
- To restore the icon, press **Ctrl+Shift+Space**. On ChromeOS, this shortcut is reserved for changing keyboard languages and may not reach the userscript

#### Troubleshooting

**Script not working?**

- Verify that your userscript manager is enabled and that the script is correctly installed
- Ensure that the site URL matches the script's `@include` patterns (for example, `https://www.linkedin.com/feed/`)
- Check the browser console for error messages
- On Google Chrome, you will have to allow userscripts:

<img width="407" height="612" alt="image" src="https://github.com/user-attachments/assets/3c67c990-abfe-45b2-90e4-be841dc8a24c" />

<img width="852" height="107" alt="image" src="https://github.com/user-attachments/assets/34cc79c6-5313-4155-a3c7-0b08dcdd700d" />

**Persistent issues?**

- [Report an issue](https://tally.so/r/QKrO28) or open an issue via [GitHub](https://github.com/Hogwai/LinkedinSponsorBlock/issues), or try to update the script

---

## Support

Found this project useful? Consider supporting its development:

- ⭐ Star this repository
- 💬 Leave a review:
  - [Chrome Web Store](https://chromewebstore.google.com/detail/linkedin-sponsor-block/dmgglmnbmokkdocpamjkcgjfjceoocbh/reviews)
  - [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/linkedin-sponsor-block/reviews/)
  - [Greasyfork](https://greasyfork.org/fr/scripts/546877-linkedin-sponsor-block/feedback)
- 🐛 [Report an issue](https://tally.so/r/QKrO28)

## License

This project is licensed under the MIT License.
