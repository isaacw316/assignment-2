const {
    calculateSum,
    findHighest,
    findLowest,
    calculateAverage
} = require("../src/numberProcessor");

test("calculates sum correctly", () => {
    expect(calculateSum([1, 2, 3, 4])).toBe(10);
});

test("finds highest number", () => {
    expect(findHighest([1, 9, 3])).toBe(9);
});

test("finds lowest number", () => {
    expect(findLowest([1, 9, 3])).toBe(1);
});

test("calculates average", () => {
    expect(calculateAverage([2, 4, 6])).toBe(4);
});
