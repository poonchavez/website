document.querySelectorAll("[data-gallery-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".gallery-carousel-slide"));
  const previous = carousel.querySelector("[data-gallery-previous]");
  const next = carousel.querySelector("[data-gallery-next]");
  const thumbnailRail = carousel.querySelector("[data-gallery-thumbnails]");
  const thumbnails = Array.from(carousel.querySelectorAll("[data-gallery-thumbnail]"));

  if (slides.length < 2 || !previous || !next || !thumbnailRail || thumbnails.length !== slides.length) return;

  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== activeIndex;
    });
    thumbnails.forEach((thumbnail, thumbnailIndex) => {
      if (thumbnailIndex === activeIndex) {
        thumbnail.setAttribute("aria-current", "true");
      } else {
        thumbnail.removeAttribute("aria-current");
      }
    });

    const activeThumbnail = thumbnails[activeIndex];
    const left = activeThumbnail.offsetLeft - (thumbnailRail.clientWidth - activeThumbnail.clientWidth) / 2;
    thumbnailRail.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  };

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => showSlide(Number(thumbnail.dataset.galleryThumbnail)));
  });
  showSlide(activeIndex);
});
