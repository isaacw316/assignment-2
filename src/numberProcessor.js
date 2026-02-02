const fs = require("fs");

function readNumbersFromFile(filePath) {
    const data = fs.readFileSync(filePath, "utf8");
    return data
        .split("\n")
        .map(line => Number(line))
        .filter(num => !isNaN(num));
}

function calculateSum(numbers) {
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}

function findHighest(numbers) {
    return Math.max(...numbers);
}

function findLowest(numbers) {
    return Math.min(...numbers);
}

function calculateAverage(numbers) {
    if (numbers.length === 0) return 0;
    return calculateSum(numbers) / numbers.length;
}

const numbers = readNumbersFromFile("data/sample-numbers.txt");

console.log("Numbers:", numbers);
console.log("Sum:", calculateSum(numbers));
console.log("Highest:", findHighest(numbers));
console.log("Lowest:", findLowest(numbers));
console.log("Average:", calculateAverage(numbers));

module.exports = {
    calculateSum,
    findHighest,
    findLowest,
    calculateAverage
};
