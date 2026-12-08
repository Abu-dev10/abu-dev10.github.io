const vastaus = document.getElementById("vastaus");
const tila = document.getElementById("tila");

function kerro(data) {
    vastaus.replaceChildren();

    const otsikko = document.createElement("h3");
    otsikko.textContent = data.teema || "Pikkujoulut";
    vastaus.appendChild(otsikko);

    const tiedot = document.createElement("dl");
    tiedot.className = "tietolista";
    const juhlanTiedot = [
        ["Päivä", data.paiva],
        ["Alkamisaika", data.alkamisaika],
        ["Paikka", data.paikka && data.paikka.nimi],
        ["Osoite", data.paikka && data.paikka.osoite],
        ["Osallistujamäärä", data.osallistujamaara]
    ];
    for (let i = 0; i < juhlanTiedot.length; i++) {
        const termi = document.createElement("dt");
        termi.textContent = juhlanTiedot[i][0];
        const arvo = document.createElement("dd");
        arvo.textContent = juhlanTiedot[i][1] === undefined ? "Ei tietoa" : String(juhlanTiedot[i][1]);
        tiedot.append(termi, arvo);
    }
    vastaus.appendChild(tiedot);

    const osallistujaOtsikko = document.createElement("h3");
    osallistujaOtsikko.textContent = "Osallistujat";
    vastaus.appendChild(osallistujaOtsikko);
    const lista = document.createElement("ul");
    lista.className = "sisalto-lista";
    const osallistujat = Array.isArray(data.osallistujat) ? data.osallistujat : [];
    for (let i = 0; i < osallistujat.length; i++) {
        const osallistuja = document.createElement("li");
        osallistuja.textContent = String(osallistujat[i]);
        lista.appendChild(osallistuja);
    }
    vastaus.appendChild(lista);
    tila.textContent = "Tiedot ladattu paikallisesta JSON-tiedostosta.";
}

fetch("pikkujoulut.json")
    .then(response => {
        if (!response.ok) {
            throw new Error("Palvelin vastasi tilakoodilla " + response.status);
        }
        return response.json();
    })
    .then(function (responseJson) {
        kerro(responseJson);
    })
    .catch(function (error) {
        tila.textContent = "Pikkujoulutietojen lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
