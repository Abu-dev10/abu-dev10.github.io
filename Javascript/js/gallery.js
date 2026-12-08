(() => {
  const { jQuery, lightbox } = window;
  lightbox.option({
    albumLabel: "Kuva %1 / %2",
    disableScrolling: true,
    fadeDuration: 250,
    imageFadeDuration: 200,
    positionFromTop: 70,
    resizeDuration: 200,
    wrapAround: true,
  });

  const labelAndFocusViewer = () => {
    const viewer = document.querySelector("#lightbox");
    viewer.setAttribute("aria-label", "Luontokuvagalleria");
    viewer.querySelector(".lb-prev").setAttribute("aria-label", "Edellinen kuva");
    viewer.querySelector(".lb-next").setAttribute("aria-label", "Seuraava kuva");
    viewer.querySelector(".lb-close").setAttribute("aria-label", "Sulje kuva");
    viewer.querySelector(".lb-cancel").setAttribute("aria-label", "Peruuta lataus");
    if (!viewer.contains(document.activeElement)) viewer.focus({ preventScroll: true });
  };

  jQuery(document).on("lightbox:open lightbox:change", labelAndFocusViewer);
})();
