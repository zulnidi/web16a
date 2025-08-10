"use strict";
const BASE_URL = "https://pokeapi.co/api/v2/";
const listado = document.getElementById("listPoke");
const template = document.getElementById("template").content;

// Obtener lista del pokemon
async function obtenerListado() {
    try {
        const response = await axios.get(`${BASE_URL}pokemon?limit=30`); 
        return response.data.results;
    } catch (error) {
        console.error("Error al obtener Pokémon:", error);
        return [];
    }
}

// Obtener detalles de un pokemon como tak
async function obtenerDetallesPokemon(url) {
    try {
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        console.error("Error al obtener detalles:", error);
        return null;
    }
}

// Renderizar pokemon
async function renderizarPokemon() {
    const pokemones = await obtenerListado();

    for (const pokemon of pokemones) {
        const detalles = await obtenerDetallesPokemon(pokemon.url);
        if (!detalles) continue;

        const clone = template.cloneNode(true);
        const card = clone.querySelector(".card");
        const img = clone.querySelector("img");
        const title = clone.querySelector(".card-title");
        const types = clone.querySelector(".pokemon-types");
        const ability = clone.querySelector(".pokemon-ability");

        // Asignar datos
        img.src = detalles.sprites.other["official-artwork"].front_default || detalles.sprites.front_default;
        img.alt = pokemon.name;
        title.textContent = `#${detalles.id} ${pokemon.name}`;
        
        // Tipos 
        types.textContent = detalles.types.map(t => t.type.name).join(", ");
        
        // Habilidad principal
        ability.textContent = detalles.abilities[0]?.ability.name || "N/A";

        listado.appendChild(clone);


    }
}

renderizarPokemon();