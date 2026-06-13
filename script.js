document.getElementById("calculateBtn").addEventListener("click", function () {
  const income = document.getElementById("income").value;
  const rate = document.getElementById("rate").value;

  try {
    const result = calculateTax(income, rate);

    document.getElementById("taxAmount").textContent =
      "₹" + result.taxAmount.toFixed(2);

    document.getElementById("netIncome").textContent =
      "₹" + result.netIncome.toFixed(2);
  } catch (error) {
    alert(error.message);
  }
});
