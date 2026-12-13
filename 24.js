// 24: Count Even and Odd Digits in a Number.

let number = 123456;

let evenCount = 0;
let oddCount = 0;

while (number > 0) {
  let digit = number % 10;

  if (digit % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }

  number = Math.floor(number / 10);
}

console.log("Even Digits =", evenCount);
console.log("Odd Digits =", oddCount);
