// 27: Armstrong Number Check.

let number = 153;

let originalNumber = number;

// Step 1: Count total digits
let temp = number;
let count = 0;

while (temp > 0) {
  count++;
  temp = Math.floor(temp / 10);
}

// Step 2: Calculate Armstrong sum
temp = number;

let sum = 0;

while (temp > 0) {
  let lastDigit = temp % 10;

  sum = sum + lastDigit ** count;

  temp = Math.floor(temp / 10);
}

// Step 3: Compare
if (sum === originalNumber) {
  console.log("Armstrong Number");
} else {
  console.log("Not an Armstrong Number");
}
