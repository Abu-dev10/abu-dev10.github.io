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

    const otsikko = document.createElement("h3");
    otsikko.textContent = data.otsikko || "Verkkosivusto";
    vastaus.appendChild(otsikko);

    const kuvaus = document.createElement("p");
    kuvaus.textContent = data.kuvaus || "";
    vastaus.appendChild(kuvaus);

    const kuvanUrl = turvallinenUrl(data.kuva);
    if (kuvanUrl) {
        const kuva = document.createElement("img");
        kuva.className = "kuvitus";
        kuva.src = kuvanUrl;
        kuva.alt = "Verkkosivustotekniikoiden kuvitus";
        kuva.loading = "lazy";
        vastaus.appendChild(kuva);
    }

    const jakso = data.opintojakso || {};
    const tiedot = document.createElement("dl");
    tiedot.className = "tietolista";
    const jaksonTiedot = [
        ["Opintojakso", jakso.nimi],
        ["Tunnus", jakso.tunnus],
        ["Opintopisteet", jakso.opintopisteet]
    ];

    for (let i = 0; i < jaksonTiedot.length; i++) {
        const termi = document.createElement("dt");
        termi.textContent = jaksonTiedot[i][0];
        const arvo = document.createElement("dd");
        arvo.textContent = jaksonTiedot[i][1] === undefined ? "Ei tietoa" : String(jaksonTiedot[i][1]);
        tiedot.append(termi, arvo);
    }
    vastaus.appendChild(tiedot);

    const sisaltoOtsikko = document.createElement("h3");
    sisaltoOtsikko.textContent = "Sisältö";
    vastaus.appendChild(sisaltoOtsikko);
    const sisaltoLista = document.createElement("ul");
    sisaltoLista.className = "sisalto-lista";
    const sisalto = Array.isArray(data.sisalto) ? data.sisalto : [];
    for (let i = 0; i < sisalto.length; i++) {
        const kohta = document.createElement("li");
        kohta.textContent = String(sisalto[i]);
        sisaltoLista.appendChild(kohta);
    }
    vastaus.appendChild(sisaltoLista);

    const tekniikatOtsikko = document.createElement("h3");
    tekniikatOtsikko.textContent = "Tekniikat ja lisätietoa";
    vastaus.appendChild(tekniikatOtsikko);
    const tekniikatLista = document.createElement("ul");
    tekniikatLista.className = "sisalto-lista";
    const tekniikat = Array.isArray(data.tekniikat) ? data.tekniikat : [];
    for (let i = 0; i < tekniikat.length; i++) {
        const tekniikka = tekniikat[i];
        const kohta = document.createElement("li");
        const linkinUrl = turvallinenUrl(tekniikka.linkki);
        if (linkinUrl) {
            const linkki = document.createElement("a");
            linkki.href = linkinUrl;
            linkki.target = "_blank";
            linkki.rel = "noopener noreferrer";
            linkki.textContent = tekniikka.aihe || "Avaa lisätieto";
            kohta.appendChild(linkki);
        } else {
            kohta.textContent = tekniikka.aihe || "Linkkiä ei ole saatavilla";
        }
        tekniikatLista.appendChild(kohta);
    }
    vastaus.appendChild(tekniikatLista);
    tila.textContent = "Tiedot ladattu.";
}

fetch("https://jaakkola.github.io/json/verkkosivusto.json")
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
        tila.textContent = "Tietojen lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
