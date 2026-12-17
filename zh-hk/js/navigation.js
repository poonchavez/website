const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-navigation");
const isDesktop = window.matchMedia("(min-width: 701px)").matches;

document.documentElement.classList.add("has-js");

navigation?.querySelectorAll(":scope > *").forEach((item, index) => {
  item.style.setProperty("--nav-delay", `${120 + index * 80}ms`);
});

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  navigation?.classList.toggle("is-open", !isOpen);
});

document.querySelectorAll("[data-about-menu]").forEach((menu) => {
  menu.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") menu.open = true;
  });
  menu.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !menu.matches(":focus-within")) menu.open = false;
  });
});

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fadeTargets = document.querySelectorAll(".page-heading, .prose > *");

if (!reducedMotion && "IntersectionObserver" in window) {
  fadeTargets.forEach((target, index) => {
    target.classList.add("fade-in-item");
    const delay = isDesktop ? Math.min(index, 7) * 110 : Math.min(index, 5) * 65;
    target.style.setProperty("--fade-delay", `${delay}ms`);
  });

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

  fadeTargets.forEach((target) => fadeObserver.observe(target));
}
