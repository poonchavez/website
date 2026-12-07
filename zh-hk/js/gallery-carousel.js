document.querySelectorAll("[data-gallery-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".gallery-carousel-slide"));
  const previous = carousel.querySelector("[data-gallery-previous]");
  const next = carousel.querySelector("[data-gallery-next]");
  const count = carousel.querySelector("[data-gallery-count]");

  if (slides.length < 2 || !previous || !next || !count) return;

  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
    });
    count.textContent = `${activeIndex + 1} / ${slides.length}`;
  };

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
  showSlide(activeIndex);
});
