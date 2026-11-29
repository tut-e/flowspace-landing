import { initMobileMenu } from "./modules/menu.js";
import { initPricingToggle } from "./modules/pricing.js";
import { initTestimonialsSlider } from "./modules/slider.js";
import { initContactForm } from "./modules/form.js";

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initPricingToggle();
  initTestimonialsSlider();
  initContactForm();
});
