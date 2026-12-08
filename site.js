const budget = document.querySelector("#budget");
const savings = document.querySelector("#savings");
const dollars = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});

function updateSavings() {
  const amount = budget.valueAsNumber;
  if (!budget.validity.valid || !Number.isFinite(amount)) {
    savings.textContent = "Enter a budget from $0 to $1 billion.";
    return;
  }
  savings.textContent = `${dollars.format(amount * 0.10)}–${dollars.format(amount * 0.15)}`;
}

budget.addEventListener("input", updateSavings);
updateSavings();
