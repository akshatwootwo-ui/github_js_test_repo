import * as calculator from './calculator';

describe('add', () => {
  test('adds 2 + 3 to equal 5', () => {
    expect(calculator.add(2, 3)).toBe(5);
  });
});

describe('multiply', () => {
  test('multiplies 2 * 3 to equal 6', () => {
    expect(calculator.multiply(2, 3)).toBe(6);
  });
});

describe('divide', () => {
  test('divides 6 / 2 to equal 3', () => {
    expect(calculator.divide(6, 2)).toBe(3);
  });

  test('throws error when dividing by zero', () => {
    expect(() => calculator.divide(6, 0)).toThrow('Cannot divide by zero');
  });
});

