(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  const themeButton = document.querySelector(".theme-toggle");

  if (menuButton && nav) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      nav.classList.toggle("is-open", !isOpen);
    });
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuButton.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
    });
  }

  const applyTheme = (theme) => {
    document.documentElement.dataset.theme = theme;
    if (!themeButton) return;
    const isDark = theme === "dark";
    themeButton.setAttribute("aria-label", isDark ? "Vaihda vaaleaan teemaan" : "Vaihda tummaan teemaan");
    themeButton.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
    themeButton.querySelector(".theme-label").textContent = isDark ? "Vaalea tila" : "Tumma tila";
  };

  let savedTheme = "light";
  try {
    savedTheme = localStorage.getItem("luontopolku-teema") === "tumma" ? "dark" : "light";
  } catch (error) {
    // Teeman vaihto toimii istunnon ajan ilman tallennustilaa.
  }
  applyTheme(savedTheme);

  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(theme);
      try {
        localStorage.setItem("luontopolku-teema", theme === "dark" ? "tumma" : "vaalea");
      } catch (error) {
        // Teema pysyy valittuna nykyisellä sivulla, vaikka tallennus estettäisiin.
      }
    });
  }
})();
