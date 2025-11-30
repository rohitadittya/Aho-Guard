// Initial banned words list (fallback)
const DEFAULT_KEYWORDS = ["violence", "drugs", "adult", "profanity", "badword"];

let ac = null;
let matchCount = 0;
const MATCH_THRESHOLD = 10; // Threshold for blocking the page

function init() {
    chrome.storage.local.get(['keywords'], (result) => {
        const keywords = result.keywords || DEFAULT_KEYWORDS;
        ac = new AhoCorasick(keywords); // Initialize Aho Corasick trie with keywords
        scanPage();
    });
}

function scanPage() {
    const walker = document.createTreeWalker(
        document.body,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );

    let node;
    const nodesToReplace = [];

    while (node = walker.nextNode()) {
        const text = node.nodeValue;
        const matches = ac.search(text); // Search for matches with the web page content

        if (matches.length > 0) {
            matchCount += matches.length;
            nodesToReplace.push({ node, matches, text });
        }
    }

    // Process replacements
    nodesToReplace.forEach(({ node, matches, text }) => {
        const fragment = document.createDocumentFragment();
        let lastIndex = 0;

        // Sort matches by index to handle them in order
        matches.sort((a, b) => a.index - b.index);

        // Filter overlapping matches (simple greedy approach)
        const filteredMatches = [];
        let lastMatchEnd = -1;
        for (const match of matches) {
            if (match.index >= lastMatchEnd) {
                filteredMatches.push(match);
                lastMatchEnd = match.index + match.keyword.length;
            }
        }

        filteredMatches.forEach(match => {
            if (match.index > lastIndex) {
                fragment.appendChild(document.createTextNode(text.substring(lastIndex, match.index)));
            }

            // Style for Blurring the matched text
            const span = document.createElement('span');
            span.textContent = match.keyword;
            span.style.filter = 'blur(4px)';
            span.style.backgroundColor = '#ffcccc';
            span.style.cursor = 'pointer';
            span.title = 'Content blocked';
            span.onclick = () => { span.style.filter = 'none'; }; // Click to reveal the text
            fragment.appendChild(span);

            lastIndex = match.index + match.keyword.length;
        });

        // Append remaining text
        if (lastIndex < text.length) {
            fragment.appendChild(document.createTextNode(text.substring(lastIndex)));
        }

        node.parentNode.replaceChild(fragment, node);
    });

    // Update the badge count
    updateBadge(matchCount);

    if (matchCount > MATCH_THRESHOLD) {
        showWarningOverlay(); // show the overlay if the match count exceeds the threshold
    }
}

function updateBadge(count) {
    // Update the badge count - sends an event to the background script
    chrome.runtime.sendMessage({ action: "updateBadge", count: count });
}

function showWarningOverlay() {
    if (document.getElementById('parental-control-overlay')) return;

    const overlay = document.createElement('div');
    overlay.id = 'parental-control-overlay';
    overlay.style.position = 'fixed';
    overlay.style.top = '0';
    overlay.style.left = '0';
    overlay.style.width = '100%';
    overlay.style.height = '100%';
    overlay.style.backgroundColor = 'rgba(0,0,0,0.9)';
    overlay.style.color = 'white';
    overlay.style.display = 'flex';
    overlay.style.flexDirection = 'column';
    overlay.style.justifyContent = 'center';
    overlay.style.alignItems = 'center';
    overlay.style.zIndex = '999999';
    overlay.style.fontFamily = 'Arial, sans-serif';

    const message = document.createElement('h1');
    message.textContent = 'Warning - Inappropriate Content Detected.';

    const subMessage = document.createElement('p');
    subMessage.textContent = `Found ${matchCount} matches. Enter Parental Control PIN to proceed.`;

    const pinInput = document.createElement('input');
    pinInput.type = 'password';
    pinInput.placeholder = 'Enter Parental Control PIN';
    pinInput.style.padding = '10px';
    pinInput.style.marginTop = '20px';
    pinInput.style.fontSize = '16px';
    pinInput.style.borderRadius = '4px';
    pinInput.style.border = '1px solid #ccc';

    const errorMsg = document.createElement('p');
    errorMsg.style.color = 'red';
    errorMsg.style.marginTop = '10px';
    errorMsg.style.display = 'none';

    const submitBtn = document.createElement('button');
    submitBtn.textContent = 'Unlock Page';
    submitBtn.style.padding = '10px 20px';
    submitBtn.style.marginTop = '10px';
    submitBtn.style.fontSize = '16px';
    submitBtn.style.cursor = 'pointer';

    submitBtn.onclick = () => {
        chrome.storage.local.get(['pin'], (result) => {
            const storedPin = result.pin || "1234";
            if (pinInput.value === storedPin) {
                overlay.remove();
            } else {
                errorMsg.textContent = 'Incorrect PIN';
                errorMsg.style.display = 'block';
                pinInput.value = '';
            }
        });
    };

    overlay.appendChild(message);
    overlay.appendChild(subMessage);
    overlay.appendChild(pinInput);
    overlay.appendChild(errorMsg);
    overlay.appendChild(submitBtn);
    document.body.appendChild(overlay);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
