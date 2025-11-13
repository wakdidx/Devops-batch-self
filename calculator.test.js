// calculator.test.js
// This file contains the unit tests for the calculator.js module, using Jest.

const calculator = require('./calculator');

// Test Case 1: Addition
test('adds 1 + 2 to equal 3', () => {
  expect(calculator.add(1, 2)).toBe(3);
});

// Test Case 2: Subtraction
test('subtracts 5 - 2 to equal 3', () => {
  expect(calculator.subtract(5, 2)).toBe(3);
});

// Test Case 3: Multiplication
test('multiplies 4 * 3 to equal 12', () => {
  expect(calculator.multiply(4, 3)).toBe(12);
});

// Test Case 4: Zero multiplication check
test('multiplying by zero should return zero', () => {
  expect(calculator.multiply(99, 0)).toBe(0);
});