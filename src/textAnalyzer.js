const fs = require("fs");

function readTextFile(filePath) {
    return fs.readFileSync(filePath, "utf8");
}


function countWords(text) {
    if (text.trim() === "") return 0;
    return text.trim().split(/\s+/).length;
}

function findLongestWord(text) {
    const words = text.trim().split(/\s+/);
    let longestWord = "";

    for (let word of words) {
        if (word.length > longestWord.length) {
            longestWord = word;
        }
    }

    return longestWord;
}

function countLines(text) {
    if (text === "") return 0;
    return text.split("\n").length;
}

const quotesText = readTextFile("data/quotes.txt");
const sampleText = readTextFile("data/sample-text.txt");

console.log("=> quotes.txt <=");
console.log("Word count:", countWords(quotesText));
console.log("Longest word:", findLongestWord(quotesText));
console.log("Line count:", countLines(quotesText));

console.log("=> sample-text.txt <=");
console.log("Word count:", countWords(sampleText));
console.log("Longest word:", findLongestWord(sampleText));
console.log("Line count:", countLines(sampleText));

module.exports = {
    countWords,
    findLongestWord,
    countLines
};
