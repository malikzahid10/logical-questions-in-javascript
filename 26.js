// 25: Check Whether a Number is Palindrome.

let number = 121;

let originalNumber = number;
let reverse = 0;

while (number > 0) {
  let lastDigit = number % 10;

  reverse = reverse * 10 + lastDigit;

  number = Math.floor(number / 10);
}

if (originalNumber === reverse) {
  console.log("Palindrome Number");
} else {
  console.log("Not Palindrome");
}
