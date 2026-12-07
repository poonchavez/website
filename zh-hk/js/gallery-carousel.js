document.querySelectorAll("[data-gallery-carousel]").forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll(".gallery-carousel-slide"));
  const previous = carousel.querySelector("[data-gallery-previous]");
  const next = carousel.querySelector("[data-gallery-next]");
  const thumbnailRail = carousel.querySelector("[data-gallery-thumbnails]");
  const thumbnails = Array.from(carousel.querySelectorAll("[data-gallery-thumbnail]"));

  if (slides.length < 2 || !previous || !next) return;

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
    if (activeThumbnail && thumbnailRail) {
      const left = activeThumbnail.offsetLeft - (thumbnailRail.clientWidth - activeThumbnail.clientWidth) / 2;
      if (typeof thumbnailRail.scrollTo === "function") {
        thumbnailRail.scrollTo({
          left,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      } else {
        thumbnailRail.scrollLeft = left;
      }
    }
  };

  previous.addEventListener("click", () => showSlide(activeIndex - 1));
  next.addEventListener("click", () => showSlide(activeIndex + 1));
  thumbnails.forEach((thumbnail) => {
    thumbnail.addEventListener("click", () => {
      const index = Number.parseInt(thumbnail.dataset.galleryThumbnail, 10);
      if (Number.isInteger(index) && index >= 0 && index < slides.length) showSlide(index);
    });
  });
  showSlide(activeIndex);
});
