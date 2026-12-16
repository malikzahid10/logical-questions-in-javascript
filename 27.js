// 26: Product of Digits of a Number.

let number = 2345;

let product = 1;

while (number > 0) {
  let lastDigit = number % 10;

  product = product * lastDigit;

  number = Math.floor(number / 10);
}

console.log("Product =", product);
