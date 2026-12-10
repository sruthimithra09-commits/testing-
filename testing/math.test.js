const subtraction=require('./math');

test('checking subtraction function', () => {
  expect(subtraction(10, 2)).toBe(8)
});