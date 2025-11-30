chrome.runtime.onInstalled.addListener(() => {
    console.log("Parental Control Extension Installed");

    // Initialize default keywords if not present
    chrome.storage.local.get(['keywords'], (result) => {
        if (!result.keywords) {
            const defaultKeywords = ["violence", "drugs", "adult", "profanity", "badword"];
            chrome.storage.local.set({ keywords: defaultKeywords, pin: "1234" }, () => {
                console.log("Default keywords and PIN initialized");
            });
        }
    });
});

/* 
Update the badge count of the active tab 
Actively listen to the messages from content script - content.js
*/
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "updateBadge") {
        const count = request.count;
        if (count > 0) {
            chrome.action.setBadgeText({ text: count.toString(), tabId: sender.tab.id });
            chrome.action.setBadgeBackgroundColor({ color: "#FF0000", tabId: sender.tab.id });
        } else {
            chrome.action.setBadgeText({ text: "", tabId: sender.tab.id });
        }
    }
});
