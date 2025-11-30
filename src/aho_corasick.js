class AhoCorasick {
    constructor(keywords) {
        this.trie = { children: {}, fail: null, output: [] };
        this.keywords = keywords;
        this.buildTrie();
        this.buildFailureLinks();
    }

    buildTrie() {
        for (const keyword of this.keywords) {
            let node = this.trie;
            for (const char of keyword.toLowerCase()) {
                if (!node.children[char]) {
                    node.children[char] = { children: {}, fail: null, output: [] };
                }
                node = node.children[char];
            }
            node.output.push(keyword);
        }
    }

    buildFailureLinks() {
        const queue = [];
        for (const char in this.trie.children) {
            const child = this.trie.children[char];
            child.fail = this.trie;
            queue.push(child);
        }

        while (queue.length > 0) {
            const node = queue.shift();
            for (const char in node.children) {
                const child = node.children[char];
                let failNode = node.fail;
                while (failNode && !failNode.children[char]) {
                    failNode = failNode.fail;
                }
                child.fail = failNode ? failNode.children[char] : this.trie;
                child.output = child.output.concat(child.fail.output);
                queue.push(child);
            }
        }
    }

    search(text) {
        let node = this.trie;
        const matches = [];
        const lowerText = text.toLowerCase();

        for (let i = 0; i < lowerText.length; i++) {
            const char = lowerText[i];
            while (node && !node.children[char]) {
                node = node.fail;
            }
            node = node ? node.children[char] : this.trie;
            if (node) {
                for (const keyword of node.output) {
                    matches.push({
                        keyword: keyword,
                        index: i - keyword.length + 1
                    });
                }
            }
        }
        return matches;
    }
}

window.AhoCorasick = AhoCorasick;
