const vastaus = document.getElementById("vastaus");
const tila = document.getElementById("tila");

function kerro(data) {
    vastaus.replaceChildren();
    const saa = data.current_weather || {};
    const yksikot = data.current_weather_units || {};

    if (saa.temperature === undefined) {
        tila.textContent = "Rajapinnan vastauksessa ei ollut nykyistä lämpötilaa.";
        tila.classList.add("virhe");
        return;
    }

    const tiedot = document.createElement("dl");
    tiedot.className = "tietolista";
    const saaTiedot = [
        ["Lämpötila", saa.temperature + " " + (yksikot.temperature || "°C")],
        ["Tuulen nopeus", saa.windspeed === undefined ? "Ei tietoa" : saa.windspeed + " " + (yksikot.windspeed || "km/h")],
        ["Tuulen suunta", saa.winddirection === undefined ? "Ei tietoa" : saa.winddirection + "°"],
        ["Havaintoaika", saa.time || "Ei tietoa"],
        ["Säätilan koodi", saa.weathercode === undefined ? "Ei tietoa" : saa.weathercode]
    ];

    for (let i = 0; i < saaTiedot.length; i++) {
        const termi = document.createElement("dt");
        termi.textContent = saaTiedot[i][0];
        const arvo = document.createElement("dd");
        arvo.textContent = String(saaTiedot[i][1]);
        tiedot.append(termi, arvo);
    }
    vastaus.appendChild(tiedot);
    tila.textContent = "Säätiedot haettu Open-Meteosta.";
}

fetch("https://api.open-meteo.com/v1/forecast?latitude=60.178&longitude=24.948&current_weather=true")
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
        tila.textContent = "Säätietojen lataus epäonnistui: " + error.message;
        tila.classList.add("virhe");
    });
