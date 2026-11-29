export function initTestimonialsSlider() {
  const track = document.getElementById("testimonials-track");
  const prevBtn = document.getElementById("testimonials-prev");
  const nextBtn = document.getElementById("testimonials-next");

  if (!track || !prevBtn || !nextBtn) return;

  const getScrollStep = () => {
    const firstCard = track.querySelector(".testimonial-card");
    if (!firstCard) return 300;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    return firstCard.offsetWidth + gap;
  };

  const updateButtonsState = () => {
    const maxScrollLeft = track.scrollWidth - track.clientWidth;
    prevBtn.disabled = track.scrollLeft <= 5;
    nextBtn.disabled = track.scrollLeft >= maxScrollLeft - 5;
  };

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: getScrollStep(), behavior: "smooth" });
  });

  track.addEventListener("scroll", updateButtonsState, { passive: true });
  window.addEventListener("resize", updateButtonsState);

  // Начальное состояние кнопок
  updateButtonsState();
}
