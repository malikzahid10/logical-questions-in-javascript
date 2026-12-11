// 23: Find the Sum of Digits of a Number.

let number = 12345;
let sum = 0;

while (number > 0) {
  let lastDigit = number % 10;

  sum = sum + lastDigit;

  number = Math.floor(number / 10);
}

console.log("Sum of Digits =", sum);
