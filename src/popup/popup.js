document.addEventListener('DOMContentLoaded', () => {
    // Setting the default values for blocked count and status -- ACTIVE TAB
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (tabs[0]) {
            chrome.action.getBadgeText({ tabId: tabs[0].id }, (text) => {
                const count = text || '0';
                document.getElementById('blocked-count').textContent = count;
            });
        }
    });

    document.getElementById('settings-btn').addEventListener('click', () => {
        alert("Settings feature coming soon!");
    });
});
