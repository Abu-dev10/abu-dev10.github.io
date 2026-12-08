const vastaus = document.getElementById("vastaus");
const tila = document.getElementById("tila");

function kerro(data) {
    vastaus.replaceChildren();
    let loytyi = false;

    for (let i = 0; i < data.length; i++) {
        const juna = data[i];
        const rivit = Array.isArray(juna.timeTableRows) ? juna.timeTableRows : [];
        let helsinkiLahto = null;
        let keravaSaapuminen = null;

        for (let j = 0; j < rivit.length; j++) {
            const rivi = rivit[j];
            if (rivi.stationShortCode === "HKI" && rivi.type === "DEPARTURE") {
                helsinkiLahto = rivi;
            }
            if (rivi.stationShortCode === "KE" && rivi.type === "ARRIVAL" && rivi.trainStopping !== false) {
                keravaSaapuminen = rivi;
            }
        }

        if (!helsinkiLahto || !keravaSaapuminen) continue;
        loytyi = true;

        const kortti = document.createElement("article");
        kortti.className = "juna";

        const otsikko = document.createElement("h3");
        const junanTyyppi = juna.trainType || "Juna";
        const junanNumero = juna.trainNumber === undefined ? "" : " " + juna.trainNumber;
        otsikko.textContent = junanTyyppi + junanNumero;
        kortti.appendChild(otsikko);

        const helsinkiAika = document.createElement("p");
        helsinkiAika.textContent = "Lähtö Helsingistä: " + (helsinkiLahto.scheduledTime || "Aikataulua ei ilmoitettu");
        kortti.appendChild(helsinkiAika);

        const keravaAika = document.createElement("p");
        keravaAika.textContent = "Saapuminen Keravalle: " + (keravaSaapuminen.scheduledTime || "Aikataulua ei ilmoitettu");
        kortti.appendChild(keravaAika);

        if (keravaSaapuminen.actualTime) {
            const toteutunut = document.createElement("p");
            toteutunut.textContent = "Toteutunut saapumisaika: " + keravaSaapuminen.actualTime;
            kortti.appendChild(toteutunut);
        }
        if (keravaSaapuminen.differenceInMinutes !== undefined) {
            const ero = document.createElement("p");
            ero.textContent = "Aikataulupoikkeama Keravalla: " + keravaSaapuminen.differenceInMinutes + " min";
            kortti.appendChild(ero);
        }
        if (keravaSaapuminen.commercialTrack) {
            const raide = document.createElement("p");
            raide.textContent = "Raide Keravalla: " + keravaSaapuminen.commercialTrack;
            kortti.appendChild(raide);
        }
        vastaus.appendChild(kortti);
    }

    if (loytyi) {
        tila.textContent = "Helsingistä Keravalle kulkevat junat haettu Digitrafficista.";
    } else {
        tila.textContent = "Vastaus haettiin, mutta Helsingistä Keravalle kulkevia junia ei löytynyt tällä hetkellä.";
    }
}

fetch("https://rata.digitraffic.fi/api/v1/live-trains/station/HKI?departing_trains=100&include_nonstopping=false")
    .then(response => {
        if (!response.ok) {
            return response.text().then(function (errorText) {
                throw new Error("HTTP " + response.status + (errorText ? ": " + errorText : ""));
            });
        }
        return response.json();
    })
    .then(function (responseJson) {
        kerro(responseJson);
    })
    .catch(function (error) {
        tila.textContent = "Junatietojen lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
