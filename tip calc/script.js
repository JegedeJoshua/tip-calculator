let selectedTipPercent = null;

const billAmountInput = document.getElementById("billAmount");
const tipButtons = document.querySelectorAll(".buttons button");
const calculateBtn = document.getElementById("calculateBtn");

const tipValueEl = document.getElementById("tipValue");
const totalValueEl = document.getElementById("totalValue");

// handle selecting a tip %
tipButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // remove old selected state
    tipButtons.forEach((b) => b.classList.remove("selected"));

    // set new selected state + value
    btn.classList.add("selected");
    selectedTipPercent = Number(btn.dataset.tip);
  });
});

// calculate on click
calculateBtn.addEventListener("click", () => {
  const bill = Number(billAmountInput.value);

  // basic validation
  if (!billAmountInput.value || bill <= 0) {
    alert("Please enter a bill amount greater than 0.");
    return;
  }

  if (selectedTipPercent === null) {
    alert("Please select a tip percentage.");
    return;
  }

  const tip = bill * (selectedTipPercent / 100);
  const total = bill + tip;

  tipValueEl.textContent = tip.toFixed(2);
  totalValueEl.textContent = total.toFixed(2);
});