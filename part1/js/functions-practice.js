/* eslint-env browser */

//STEP 1
function halfNumber(num) {
  const result = num / 2;
  console.log(`Half of ${num} is ${result}.`);
  return result;
}
function runHalfNumber() {
  const value = Number(prompt("Enter a number:"));
  if (Number.isNaN(value)) return alert("Not a number.");
  const res = halfNumber(value);
  alert(`Half of ${value} is ${res}.`);
}

//STEP 2
function squareNumber(num) {
  const result = num * num;
  console.log(`The result of squaring the number ${num} is ${result}.`);
  return result;
}
function runSquareNumber() {
  const value = Number(prompt("Enter a number:"));
  if (Number.isNaN(value)) return alert("Not a number.");
  const res = squareNumber(value);
  alert(`The result of squaring the number ${value} is ${res}.`);
}

//STEP 3
function percentOf(part, whole) {
  const pct = (part / whole) * 100;
  const rounded = Number(pct.toFixed(2));
  console.log(`${part} is ${rounded}% of ${whole}.`);
  return rounded;
}
function runPercentOf() {
  const a = Number(prompt("Enter the first number (part):"));
  const b = Number(prompt("Enter the second number (whole):"));
  if (Number.isNaN(a) || Number.isNaN(b) || b === 0) return alert("Invalid input.");
  const res = percentOf(a, b);
  alert(`${a} is ${res}% of ${b}.`);
}

//STEP 4
function findModulus(a, b) {
  const mod = a % b;
  console.log(`${mod} is the modulus of ${a} and ${b}.`);
  return mod;
}
function runFindModulus() {
  const a = Number(prompt("Enter first number:"));
  const b = Number(prompt("Enter second number:"));
  if (Number.isNaN(a) || Number.isNaN(b) || b === 0) return alert("Invalid input.");
  const res = findModulus(a, b);
  alert(`${res} is the modulus of ${a} and ${b}.`);
}

//STEP 5
// Uses arguments object + prompt with comma-separated values
function sumAllNumbers() {
  let total = 0;
  for (let i = 0; i < arguments.length; i++) {
    const n = Number(arguments[i]);
    if (!Number.isNaN(n)) total += n;
  }
  return total;
}
function runSumNumbers() {
  const input = prompt("Enter numbers separated by commas (e.g., 1,2,3):");
  if (input === null) return; // cancel
  const parts = input.split(",").map(s => s.trim());
  const total = sumAllNumbers.apply(null, parts);
  alert(`Sum = ${total}`);
  console.log(`Sum of [${parts.join(", ")}] = ${total}`);
}
