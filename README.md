# Parental Control Chrome Extension

A powerful Chrome extension that helps create a safer browsing environment by automatically detecting and blocking inappropriate content in real-time.

## 🛡️ Features

*   **Real-time Content Scanning**: Scans web pages as they load using the efficient **Aho-Corasick algorithm**.
*   **Smart Blurring**: Automatically blurs inappropriate words while keeping the rest of the content visible.
*   **Badge Notifications**: Shows a count of blocked items on the extension icon.
*   **Page Blocking**: Blocks the entire page if a high volume of inappropriate content is detected.
*   **PIN Protection**: Requires a security PIN to bypass the block screen (Default PIN: `1234`).

## 🚀 Installation

Since the development of this extension is in progress, you need to load it in "Developer Mode".

1.  **Clone or Download** this repository to your computer.
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Toggle **Developer mode** in the top right corner.
4.  Click the **Load unpacked** button.
5.  Select the folder where you saved this project (the folder containing `manifest.json`).

## 📖 Usage

1.  **Browse the Web**: The extension automatically runs on every page you visit.
2.  **View Blocked Content**:
    *   Inappropriate words will be blurred out.
    *   Hover over a blurred word and click the blurred word to reveal it.
3.  **Check the Badge**: The red number on the extension icon shows how many threats were found on the current tab.
4.  **Warning Overlay**: If a page has too many inappropriate words (default threshold: 10), a warning screen will appear.
    *   Enter the PIN (`1234`) to unlock the page.

## ⚙️ Configuration

*   **Default PIN**: `1234`
*   **Default Keywords**: `violence`, `drugs`, `adult`, `profanity`, `badword`

*Note: Settings UI is coming soon!*
