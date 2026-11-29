export function initPricingToggle() {
  const toggleBtn = document.getElementById("billing-switch");
  const amounts = document.querySelectorAll(".pricing-card__amount");
  const notes = document.querySelectorAll(".pricing-card__note");
  const monthlyLabel = document.querySelector('[data-period-label="monthly"]');
  const yearlyLabel = document.querySelector('[data-period-label="yearly"]');

  if (!toggleBtn || !amounts.length) return;

  let isYearly = false;

  toggleBtn.addEventListener("click", () => {
    isYearly = !isYearly;
    toggleBtn.setAttribute("aria-checked", String(isYearly));

    monthlyLabel?.classList.toggle("is-active", !isYearly);
    yearlyLabel?.classList.toggle("is-active", isYearly);

    amounts.forEach((amountEl) => {
      amountEl.classList.add("is-updating");

      setTimeout(() => {
        amountEl.textContent = isYearly
          ? amountEl.dataset.yearly
          : amountEl.dataset.monthly;
        amountEl.classList.remove("is-updating");
      }, 150);
    });

    notes.forEach((noteEl) => {
      noteEl.textContent = isYearly
        ? noteEl.dataset.noteYearly
        : noteEl.dataset.noteMonthly;
    });
  });
}
