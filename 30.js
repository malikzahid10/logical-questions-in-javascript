// Find the Smallest Digit in a Number

let number = 58329;

let smallest = 9;

while (number > 0) {
  let lastDigit = number % 10;

  if (lastDigit < smallest) {
    smallest = lastDigit;
  }

  number = Math.floor(number / 10);
}

console.log("Smallest Digit =", smallest);
