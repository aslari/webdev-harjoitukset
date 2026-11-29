"use strict";

const query = document.getElementById("haku");

async function fetchSarja() {
  try {
    const response = await fetch(
      "https://api.tvmaze.com/search/shows?q=${query}" // muutettu ${query}
    );
        if (!response.ok) {
            // Tarkistetaan, onnistuiko pyyntö (tilakoodi 200–299)
            throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
        }
        const tvdata = await response.json();

        //muuttujat
        const sarjannimi = data[0].show.name;
        const sarjanlinkki = data[0].show.url;
        const sarjankuva = data[0].show.image.medium;
        const sarjantiivistelma = data[0].show.summary;

        //muutetaan html
        let lisaasarjannnimi = document.getElementsByClassName("nimi");
        lisaasarjannnimi.innerText = sarjannimi;
        let lisaasarjanlinkki = document.getElementById("href");
        lisaasarjanlinkki.innerHTML = sarjanlinkki;
        let lisaasarjankuva = document.getElementById("src");
        lisaasarjankuva.innerHTML = sarjankuva;
        let lisaasarjantiivistelma = document.getElementsByClassName("tiivistelma");
        lisaasarjantiivistelma.innerText = sarjantiivistelma;

        console.log("Haettu data");

  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
}
fetchSarja();