// 28: Find the Largest Digit in a Number

let number = 58329;

let largest = 0;

while (number > 0) {
  let lastDigit = number % 10;

  if (lastDigit > largest) {
    largest = lastDigit;
  }

  number = Math.floor(number / 10);
}

console.log("Largest Digit =", largest);
