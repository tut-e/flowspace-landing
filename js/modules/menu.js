export function initMobileMenu() {
  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const navLinks = nav?.querySelectorAll("a");

  if (!burger || !nav) return;

  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !nav.classList.contains("is-open");

    nav.classList.toggle("is-open", isOpen);
    burger.classList.toggle("is-active", isOpen);
    document.body.classList.toggle("no-scroll", isOpen);

    burger.setAttribute("aria-expanded", String(isOpen));
    burger.setAttribute("aria-label", isOpen ? "Закрыть меню" : "Открыть меню");
  };

  burger.addEventListener("click", () => toggleMenu());

  // Закрытие при клике на пункт меню
  navLinks?.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  // Закрытие по клавише Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      toggleMenu(true);
    }
  });
}
