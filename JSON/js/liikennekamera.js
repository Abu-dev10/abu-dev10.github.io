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

function kerro(data) {
    vastaus.replaceChildren();

    const tiedot = document.createElement("dl");
    tiedot.className = "tietolista";
    const paivitys = document.createElement("dt");
    paivitys.textContent = "Tietojen päivitysaika";
    const paivitysaika = document.createElement("dd");
    paivitysaika.textContent = data.dataUpdatedTime || "Ei ilmoitettu";
    tiedot.append(paivitys, paivitysaika);
    vastaus.appendChild(tiedot);

    const kamerat = Array.isArray(data.presets) ? data.presets : [];
    if (kamerat.length === 0) {
        tila.textContent = "Rajapinta vastasi, mutta siinä ei ollut kamerakuvien luetteloa.";
        return;
    }

    for (let i = 0; i < kamerat.length; i++) {
        const kamera = kamerat[i];
        const kortti = document.createElement("article");
        kortti.className = "kamera";

        const otsikko = document.createElement("h3");
        otsikko.textContent = kamera.id || "Kamerakuva";
        kortti.appendChild(otsikko);

        const tunniste = document.createElement("p");
        tunniste.textContent = "Tunniste: " + (kamera.id || "Ei ilmoitettu");
        kortti.appendChild(tunniste);

        if (kamera.measuredTime) {
            const aika = document.createElement("p");
            aika.textContent = "Kuvan aika: " + kamera.measuredTime;
            kortti.appendChild(aika);
        }

        const kuvaUrl = turvallinenUrl("https://weathercam.digitraffic.fi/" + encodeURIComponent(kamera.id || "") + ".jpg");
        if (kuvaUrl) {
            const kuva = document.createElement("img");
            kuva.className = "kamerakuva";
            kuva.src = kuvaUrl;
            kuva.alt = "Liikennekameran kuva: " + (kamera.id || "");
            kuva.loading = "lazy";
            kortti.appendChild(kuva);
        }
        vastaus.appendChild(kortti);
    }
    tila.textContent = "Kameratiedot haettu.";
}

fetch("https://tie.digitraffic.fi/api/weathercam/v1/stations/C01513/data")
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
        tila.textContent = "Kameratietojen lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
