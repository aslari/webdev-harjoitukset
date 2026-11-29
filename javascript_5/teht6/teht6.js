"use strict";

const query = document.getElementById("haku");

document.addEventListener("submit", async function (evt) {
    // ... estetään lomakkeen oletustoiminto (sivun uudelleenlataus).
    evt.preventDefault();
    const hakudata = {
        body: JSON.stringify({
        query: document.querySelector("input[name=q]").value
        }),
        method: "POST",
        headers: {
        "Content-type": "application/json",
        },
    };
  try {
    const response = await fetch(
      "https://api.chucknorris.io/jokes/search?query=", hakudata);
    if (!response.ok) {
      // Tarkistetaan, onnistuiko pyyntö (tilakoodi 200–299)
      throw new Error("HTTP-virhe! Tilakoodi: " + response.status);
    }
    const json = await response.json();
    const joke = data.result[0].value;
    console.log("Chuck Norris -vitsi:", joke);
    console.log(json);

    let lisays = document.querySelector("vitsi");
    let jokelisays = document.createElement("p");
    jokelisays.innerText = joke;
    lisays.appendChild(jokelisays);

    return joke;
  } catch (error) {
    console.error("Virhe datan haussa:", error);
  }
});

console.log("Haetaan dataa");