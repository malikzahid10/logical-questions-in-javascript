// 32: Print All Prime Numbers Between 1 and N

let n = 20;

for (let number = 2; number <= n; number++) {
  let isPrime = true;

  for (let i = 2; i < number; i++) {
    if (number % i === 0) {
      isPrime = false;
      break;
    }
  }

  if (isPrime) {
    console.log(number);
  }
}
