"use strict";

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=50";
const pokemonList = document.getElementById("pokemon-list");
const pokemonCache = {};

// Inicializa la app
document.addEventListener("DOMContentLoaded", init);

function init() {
    pokemonList.innerHTML = `<li>Cargando Pokémon...</li>`;

    fetch(API_URL)
        .then(response => {
            if (!response.ok) throw new Error("No se pudo obtener la información.");
            return response.json();
        })
        .then(json => {
            const { results } = json;
            pokemonList.innerHTML = "";
            for (let [index, pokemon] of results.entries()) {
                const card = createPokemonCard(pokemon, index + 1);
                pokemonList.appendChild(card);
            }
        })
        .catch(error => {
            pokemonList.innerHTML = `<li>Error: ${error.message}</li>`;
        })
        .finally(() => {
            console.info("Se ha finalizado la promesa principal");
        });
}

function createPokemonCard(pokemon, index) {
    const card = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = `#${index} ${capitalize(pokemon.name)}`;
    link.href = "#";

    link.addEventListener("click", e => {
        e.preventDefault();
        toggleDetails(pokemon, card);
    });

    card.appendChild(link);
    return card;
}

function toggleDetails(pokemon, card) {
    let detailsContainer = card.querySelector(".details");

    if (detailsContainer) {
        detailsContainer.remove();
        return;
    }

    detailsContainer = document.createElement("div");
    detailsContainer.className = "details";
    card.appendChild(detailsContainer);

    if (pokemonCache[pokemon.name]) {
        renderDetails(pokemonCache[pokemon.name], detailsContainer);
        return;
    }

    fetch(pokemon.url)
        .then(response => {
            if (!response.ok) throw new Error("No se pudo obtener la información.");
            return response.json();
        })
        .then(data => {
            pokemonCache[pokemon.name] = data;
            renderDetails(data, detailsContainer);
        })
        .catch(error => {
            detailsContainer.innerHTML = `<p>Error al cargar detalles: ${error.message}</p>`;
        })
        .finally(() => {
            console.info(`Detalles cargados para ${pokemon.name}`);
        });
}

function renderDetails(pokemonData, container) {
    container.innerHTML = "";

    const image = document.createElement("img");
    image.src = pokemonData.sprites.other["official-artwork"].front_default;
    image.alt = pokemonData.name;

    container.appendChild(image);
    container.appendChild(createInfoElement("ID", `#${pokemonData.id}`));
    container.appendChild(createInfoElement("Tipo", getTypes(pokemonData)));
    container.appendChild(createInfoElement("Habilidad", getMainAbility(pokemonData)));
}

function createInfoElement(label, value) {
    const element = document.createElement("p");
    element.innerHTML = `<strong>${label}:</strong> ${value}`;
    return element;
}

function capitalize(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function getTypes(data) {
    return data.types.map(t => t.type.name).join(", ");
}

function getMainAbility(data) {
    return data.abilities[0]?.ability.name || "N/A";
}
