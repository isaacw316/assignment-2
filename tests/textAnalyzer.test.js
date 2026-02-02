const {
    countWords,
    findLongestWord,
    countLines
} = require("../src/textAnalyzer");

test("counts words correctly", () => {
    const text = "Hello world from Jest";
    expect(countWords(text)).toBe(4);
});

test("finds the longest word", () => {
    const text = "cat hippopotamus dog";
    expect(findLongestWord(text)).toBe("hippopotamus");
});

test("counts lines correctly", () => {
    const text = "line one\nline two\nline three";
    expect(countLines(text)).toBe(3);
});
