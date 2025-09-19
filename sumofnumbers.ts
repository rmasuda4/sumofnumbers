// 1. Using a for-loop
function sumFor(numbers: number[]): number {
  let sum = 0;
  for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
  }
  return sum;
}

// 2. Using a while-loop
function sumWhile(numbers: number[]): number {
  let sum = 0;
  let i = 0;
  while (i < numbers.length) {
    sum += numbers[i];
    i++;
  }
  return sum;
}

// 3. Using recursion
function sumRecursion(numbers: number[]): number {
  // Base case: if the list is empty, return 0
  if (numbers.length === 0) {
    return 0;
  }
  // Recursive case: first element + sum of the rest
  return numbers[0] + sumRecursion(numbers.slice(1));
}

// 4. Using Array functional programming (reduce)
function sumTheFunctionalWay(numbers: number[]): number {
  return numbers.reduce((accumulator, current) => accumulator + current, 0);
}

// Example calls with console.log
const nums = [1, 2, 3, 4];

console.log('sumFor:', sumFor(nums));
console.log('sumWhile:', sumWhile(nums));
console.log('sumRecursion:', sumRecursion(nums));
console.log('sumTheFunctionalWay:', sumTheFunctionalWay(nums));
