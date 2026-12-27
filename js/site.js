(() => {
  const button = document.querySelector(".english-menu-toggle");
  const nav = document.querySelector(".english-nav");
  button?.addEventListener("click", () => { const open = button.getAttribute("aria-expanded") !== "true"; button.setAttribute("aria-expanded", String(open)); button.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu"); nav?.classList.toggle("is-open", open); });
  const menu = document.querySelector("[data-about-menu]");
  menu?.addEventListener("pointerenter", event => { if (event.pointerType === "mouse") menu.open = true; });
  menu?.addEventListener("pointerleave", event => { if (event.pointerType === "mouse" && !menu.matches(":focus-within")) menu.open = false; });

  const gallery = document.querySelector("[data-gallery-grid]");
  const lightbox = document.querySelector("[data-gallery-lightbox]");
  if (gallery && lightbox) {
    const photos = [...gallery.querySelectorAll("[data-gallery-src]")];
    const image = lightbox.querySelector("[data-gallery-image]");
    const count = lightbox.querySelector("[data-gallery-count]");
    let active = 0;
    const show = index => {
      active = (index + photos.length) % photos.length;
      image.src = photos[active].dataset.gallerySrc;
      image.alt = `Photograph ${active + 1}`;
      count.textContent = `${active + 1} / ${photos.length}`;
    };
    photos.forEach((photo, index) => photo.addEventListener("click", () => {
      show(index);
      lightbox.showModal();
    }));
    lightbox.querySelector("[data-gallery-close]").addEventListener("click", () => lightbox.close());
    lightbox.querySelector("[data-gallery-previous]").addEventListener("click", () => show(active - 1));
    lightbox.querySelector("[data-gallery-next]").addEventListener("click", () => show(active + 1));
    lightbox.addEventListener("click", event => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); show(active - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(active + 1); }
    });
    lightbox.addEventListener("close", () => { image.removeAttribute("src"); });
  }

  const blogBody = document.querySelector(".blog-post-body");
  if (blogBody) {
    const images = [...blogBody.querySelectorAll("img")];
    if (images.length) {
      const imageLightbox = document.createElement("dialog");
      imageLightbox.className = "blog-image-lightbox";
      imageLightbox.setAttribute("aria-label", "Enlarged blog image");
      imageLightbox.innerHTML = '<button class="blog-image-lightbox-close" type="button" aria-label="Close enlarged image">×</button><figure class="blog-image-lightbox-figure"><img class="blog-image-lightbox-image" alt=""><figcaption class="blog-image-lightbox-caption"></figcaption></figure>';
      blogBody.append(imageLightbox);

      const enlargedImage = imageLightbox.querySelector(".blog-image-lightbox-image");
      const caption = imageLightbox.querySelector(".blog-image-lightbox-caption");
      const closeButton = imageLightbox.querySelector(".blog-image-lightbox-close");

      images.forEach(image => {
        const trigger = document.createElement("button");
        trigger.type = "button";
        trigger.className = "blog-image-trigger";
        trigger.setAttribute("aria-label", `Enlarge image${image.alt ? `: ${image.alt}` : ""}`);
        image.before(trigger);
        trigger.append(image);
        trigger.addEventListener("click", () => {
          enlargedImage.src = image.currentSrc || image.src;
          enlargedImage.alt = image.alt;
          caption.textContent = image.alt;
          caption.hidden = !image.alt;
          imageLightbox.showModal();
        });
      });

      closeButton.addEventListener("click", () => imageLightbox.close());
      imageLightbox.addEventListener("click", event => {
        if (event.target === imageLightbox) imageLightbox.close();
      });
      imageLightbox.addEventListener("close", () => {
        enlargedImage.removeAttribute("src");
      });
    }
  }

  const portfolioFilters = [...document.querySelectorAll("[data-portfolio-filter]")];
  const projects = [...document.querySelectorAll(".markdown-project[data-categories]")];
  const portfolioStatus = document.querySelector("[data-portfolio-status]");
  if (portfolioFilters.length && projects.length) {
    const setPortfolioFilter = category => {
      let shown = 0;
      projects.forEach(project => {
        const categories = project.dataset.categories.split("|");
        const visible = category === "all" || categories.includes(category);
        project.hidden = !visible;
        if (visible) shown += 1;
      });
      portfolioFilters.forEach(filter => {
        const active = filter.dataset.portfolioFilter === category;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      if (portfolioStatus) portfolioStatus.textContent = category === "all" ? `Showing all ${shown} projects` : `Showing ${shown} ${category} ${shown === 1 ? "project" : "projects"}`;
    };
    portfolioFilters.forEach(filter => filter.addEventListener("click", () => setPortfolioFilter(filter.dataset.portfolioFilter)));
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const desktop = window.matchMedia("(min-width: 701px)").matches;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } }), { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });
  document.querySelectorAll(".english-content > main:not(.english-blank-home) > *, .english-content .prose > *, .english-content .resume-block, .english-content .post-list-item, .english-content .markdown-project").forEach((el, i) => { el.classList.add("english-fade-item"); el.style.setProperty("--fade-delay", `${Math.min(i, desktop ? 7 : 5) * (desktop ? 110 : 65)}ms`); observer.observe(el); });
})();
