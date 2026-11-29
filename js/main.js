import { initMobileMenu } from "./modules/menu.js";
import { initPricingToggle } from "./modules/pricing.js";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initPricingToggle();
});
