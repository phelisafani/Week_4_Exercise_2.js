//Function: sum
// Calculates all numbers from 0 up to the parameter.
// Checks if parameter is an integer without using Number.isInteger() or regex.
function sum(n) {
  if (typeof n !== 'number' || n % 1 !== 0) {
    return "The value passed is not a number";
  }
  let total = 0;
  for (let q = 0; q <= n; q++) {
    total += q;
  }
  return total;
}

//Test
console.log("Sum test:", sum(5)); // Output: 15
console.log("Sum test (invalid):", sum("five")); // Output: The value passed is not a number


//Function: factorial
// Calculates the factorial of a number.
function factorial(num) {
  let result = 1;
  for (let q = num; q > 0; q--) {
    result *= q;
  }
  return result;
}

// Test
console.log("Factorial test:", factorial(4)); // Output: 24


//Function: funkyMath
// Performs different operations depending on the number of arguments.
function funkyMath(e, f, g, h) {
  if (arguments.length === 2) {
    return f - e;
  } else if (arguments.length === 3) {
    return e + f + g;
  } else if (arguments.length === 4) {
    let firstSum = e + f;
    let secondSum = g + h;
    return firstSum / secondSum;
  } else {
    return "Invalid number of arguments";
  }
}

// Test
console.log("funkyMath (2 args):", funkyMath(2, 8)); // Output: 6
console.log("funkyMath (3 args):", funkyMath(2, 3, 5)); // Output: 10
console.log("funkyMath (4 args):", funkyMath(8, 2, 3, 5)); // Output: 1.25


//Loop: Remove odd numbers and sort them
let numbers = [5, 27, 40, 55, 8, 66];
let oddNumbers = [];

for (let b = 0; b < numbers.length; b++) {
  if (numbers[b] % 2 !== 0) {
    oddNumbers.push(numbers[b]);
  }
}

oddNumbers.sort((a, b) => a - b);
console.log("Odd numbers sorted:", oddNumbers); // Output: [1, 33, 45]


//Object: me
let me = {
  firstName: 'Sikhanyisele',
  lastName: 'Makisi',
  age: 15,
  favouriteColour: 'Purple',
  dreamCar: 'Range Rover'
};

// Add new property
me.favouriteFood = 'Pizza';

// Delete age property
delete me.age;

console.log("Me object:", me); 