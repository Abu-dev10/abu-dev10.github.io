const form = document.querySelector("#palaute-lomake");
const response = document.querySelector("#vastaus");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const name = formData.get("nimi").trim();
    const details = [
        ["Sähköposti", formData.get("sahkoposti")],
        ["Puhelin", formData.get("puhelin") || "Ei ilmoitettu"],
        ["Aihe", formData.get("aihe")],
        ["Kiinnostava sisältö", formData.getAll("sisalto").join(", ") || "Ei valintoja"],
        ["Harjoittelutiheys", formData.get("useys")],
        ["Viestisi", formData.get("viesti").trim()]
    ];

    const heading = document.createElement("h2");
    heading.textContent = `Hei, ${name}! Kiitos palautteestasi.`;

    response.replaceChildren(heading);
    details.forEach(([label, value]) => {
        const paragraph = document.createElement("p");
        paragraph.textContent = `${label}: ${value}`;
        response.append(paragraph);
    });
});

form.addEventListener("reset", () => {
    response.replaceChildren();
});
