// 31: Count Frequency of a Particular Digit.

let number = 12234522;
let target = 2;

let count = 0;

while (number > 0) {
  let lastDigit = number % 10;

  if (lastDigit === target) {
    count++;
  }

  number = Math.floor(number / 10);
}

console.log("Frequency =", count);
