"use strict";

const query = document.getElementById("haku");

async function fetchData() {
  try {
    const response = await fetch(
      "https://api.tvmaze.com/search/shows?q=${query}" // muutettu ${query}
    );
    if (!response.ok) {
      // Tarkistetaan, onnistuiko pyyntö (tilakoodi 200–299)
      throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
    }
    const data = await response.json();
    console.log("Haettu data:", data);
    return data;
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
}
fetchData();
console.log("Haetaan dataa annetusta TV-sarjasta.");