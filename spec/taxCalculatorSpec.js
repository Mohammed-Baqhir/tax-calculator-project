const { calculateTax } = require("../taxCalculator");

describe("Tax Calculator", function () {
  it("calculates 10 percent tax correctly", function () {
    const result = calculateTax(100000, 10);
    expect(result.taxAmount).toBe(10000);
  });

  it("calculates net income correctly", function () {
    const result = calculateTax(100000, 10);
    expect(result.netIncome).toBe(90000);
  });

  it("calculates 0 percent tax correctly", function () {
    const result = calculateTax(50000, 0);
    expect(result.taxAmount).toBe(0);
  });

  it("handles decimal tax rates correctly", function () {
    const result = calculateTax(80000, 12.5);
    expect(result.taxAmount).toBe(10000);
  });

  it("handles zero income correctly", function () {
    const result = calculateTax(0, 15);
    expect(result.netIncome).toBe(0);
  });

  it("throws error for negative income", function () {
    expect(function () {
      calculateTax(-1000, 10);
    }).toThrowError("Income and rate cannot be negative");
  });

  it("throws error for invalid input", function () {
    expect(function () {
      calculateTax("abc", 10);
    }).toThrowError("Income and rate must be valid numbers");
  });
});
