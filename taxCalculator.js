function calculateTax(income, rate) {
  const numericIncome = Number(income);
  const numericRate = Number(rate);

  if (Number.isNaN(numericIncome) || Number.isNaN(numericRate)) {
    throw new Error("Income and rate must be valid numbers");
  }

  if (numericIncome < 0 || numericRate < 0) {
    throw new Error("Income and rate cannot be negative");
  }

  const taxAmount = numericIncome * (numericRate / 100);
  const netIncome = numericIncome - taxAmount;

  return {
    taxAmount,
    netIncome
  };
}

if (typeof module !== "undefined") {
  module.exports = { calculateTax };
}
