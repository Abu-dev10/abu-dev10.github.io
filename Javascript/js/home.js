(() => {
  const slides = [...document.querySelectorAll(".carousel-slide")];
  if (!slides.length) return;

  const count = document.querySelector(".carousel-count");
  let current = 0;

  const showSlide = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === current;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });
    count.innerHTML = `${String(current + 1).padStart(2, "0")} <span>/</span> ${String(slides.length).padStart(2, "0")}`;
  };

  document.querySelector(".carousel-prev").addEventListener("click", () => showSlide(current - 1));
  document.querySelector(".carousel-next").addEventListener("click", () => showSlide(current + 1));
})();
