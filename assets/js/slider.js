/*
  Simple lightweight testimonial slider.
  Add data-slider to a wrapper containing data-slide elements and optional controls.
*/

(function () {
  "use strict";

  document.querySelectorAll("[data-slider]").forEach((slider) => {
    const slides = Array.from(slider.querySelectorAll("[data-slide]"));
    const next = slider.querySelector("[data-slider-next]");
    const prev = slider.querySelector("[data-slider-prev]");
    let index = 0;

    if (!slides.length) return;

    const showSlide = (nextIndex) => {
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.hidden = slideIndex !== index;
        slide.setAttribute("aria-hidden", String(slideIndex !== index));
      });
    };

    if (next) next.addEventListener("click", () => showSlide(index + 1));
    if (prev) prev.addEventListener("click", () => showSlide(index - 1));

    showSlide(0);

    const autoplay = slider.dataset.autoplay === "true";
    if (autoplay && slides.length > 1) {
      setInterval(() => showSlide(index + 1), 5500);
    }
  });
})();
