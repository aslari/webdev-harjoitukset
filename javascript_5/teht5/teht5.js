"use strict";

const query = document.getElementById("haku");

async function fetchData() {
  try {
    const response = await fetch(
      "https://api.chucknorris.io/jokes/random"
    );
    if (!response.ok) {
      // Tarkistetaan, onnistuiko pyyntö (tilakoodi 200–299)
      throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
    }
    const data = await response.json();
    const joke = data.value;
    console.log("Chuck Norris -vitsi:", joke);
    return joke;
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
}
fetchData();
console.log("Haetaan dataa");