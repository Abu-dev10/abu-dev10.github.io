const vastaus = document.getElementById("vastaus");
const tila = document.getElementById("tila");

function turvallinenUrl(arvo) {
    try {
        const url = new URL(arvo);
        if (url.protocol === "https:" || url.protocol === "http:") {
            return url.href;
        }
    } catch (virhe) {
        return "";
    }
    return "";
}

function kieliTeksti(arvo) {
    if (typeof arvo === "string") {
        return arvo;
    }
    if (arvo && typeof arvo === "object") {
        return arvo.fi || arvo.en || arvo.sv || "";
    }
    return "";
}

function kerro(data) {
    vastaus.replaceChildren();
    const tapahtumat = Array.isArray(data.data) ? data.data : [];
    if (tapahtumat.length === 0) {
        tila.textContent = "Rajapinta ei palauttanut tällä hetkellä tapahtumia.";
        return;
    }

    for (let i = 0; i < tapahtumat.length; i++) {
        const tapahtuma = tapahtumat[i];
        const kortti = document.createElement("article");
        kortti.className = "tapahtuma";

        const otsikko = document.createElement("h3");
        otsikko.textContent = kieliTeksti(tapahtuma.name) || "Nimetön tapahtuma";
        kortti.appendChild(otsikko);

        const kuvaus = document.createElement("p");
        const kuvausTeksti = kieliTeksti(tapahtuma.short_description) || kieliTeksti(tapahtuma.description);
        kuvaus.textContent = kuvausTeksti
            ? new DOMParser().parseFromString(kuvausTeksti, "text/html").body.textContent.trim()
            : "Kuvausta ei ole saatavilla.";
        kortti.appendChild(kuvaus);

        const aika = document.createElement("p");
        aika.textContent = "Alkaa: " + (tapahtuma.start_time || "Ei ilmoitettu");
        kortti.appendChild(aika);

        const paikka = tapahtuma.location && tapahtuma.location.name;
        const paikkaTeksti = document.createElement("p");
        paikkaTeksti.textContent = "Paikka: " + (kieliTeksti(paikka) || "Malmitalo");
        kortti.appendChild(paikkaTeksti);

        const tapahtumaUrl = turvallinenUrl(kieliTeksti(tapahtuma.info_url));
        if (tapahtumaUrl) {
            const linkki = document.createElement("a");
            linkki.href = tapahtumaUrl;
            linkki.target = "_blank";
            linkki.rel = "noopener noreferrer";
            linkki.textContent = "Tapahtuman lisätiedot";
            kortti.appendChild(linkki);
        }

        vastaus.appendChild(kortti);
    }
    tila.textContent = "Tapahtumat haettu Linked Events -rajapinnasta (" + tapahtumat.length + ").";
}

fetch("https://api.hel.fi/linkedevents/v1/event/?location=tprek:8740&start=today&format=json")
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
        tila.textContent = "Tapahtumien lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
