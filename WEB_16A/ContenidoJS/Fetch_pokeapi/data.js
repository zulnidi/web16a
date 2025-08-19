'use strict';

const API_URL = 'https://pokeapi.co/api/v2/pokemon?limit=20';
const pokemonList = document.getElementById('pokemon-list');
const pokemonCache = {};

// Inicia la carga de la lista de pokemon al cargar la pagina
async function init() {
  try {
    pokemonList.innerHTML = `<li>Cargando Pokémon...</li>`;
    const { results } = await fetchData(API_URL);
    renderPokemonList(results);
  } catch (error) {
    pokemonList.innerHTML = `<li>Error: ${error.message}</li>`;
  }
}

// Renderiza la lista del poemon
function renderPokemonList(pokemons) {
  pokemonList.innerHTML = '';
  pokemons.forEach((pokemon, index) => {
    const card = createPokemonCard(pokemon, index + 1);
    pokemonList.appendChild(card);
  });
}

// Crea una tarjeta del pokemon con su nombre y funcionalidad
function createPokemonCard(pokemon, index) {
  const card = document.createElement('li');
  const link = document.createElement('a');
  link.textContent = `#${index} ${capitalize(pokemon.name)}`;
  link.href = '#';

  link.addEventListener('click', (e) => {
    e.preventDefault();
    toggleDetails(pokemon, card);
  });
  
  card.appendChild(link);
  return card;
}

// Muestra o oculta
async function toggleDetails(pokemon, card) {
  let detailsContainer = card.querySelector('.details');

  if (detailsContainer) {
    detailsContainer.remove();
    return;
  }
  
  detailsContainer = document.createElement('div');
  detailsContainer.className = 'details';
  card.appendChild(detailsContainer);

  if (pokemonCache[pokemon.name]) {
    renderDetails(pokemonCache[pokemon.name], detailsContainer);
    return;
  }
  
  try {
    detailsContainer.innerHTML = `<p>Cargando detalles...</p>`;
    const data = await fetchData(pokemon.url);
    pokemonCache[pokemon.name] = data;
    renderDetails(data, detailsContainer);
  } catch (error) {
    detailsContainer.innerHTML = `<p>Error al cargar detalles: ${error.message}</p>`;
  }
}

// Renderiza los pokemones, creando cada elemento del dom
function renderDetails(pokemonData, container) {
  container.innerHTML = ''; 

  const image = document.createElement('img');
  image.src = pokemonData.sprites.other['official-artwork'].front_default;
  image.alt = pokemonData.name;

  const idInfo = createInfoElement('ID', `#${pokemonData.id}`);
  const typeInfo = createInfoElement('Tipo', getTypes(pokemonData));
  const abilityInfo = createInfoElement('Habilidad', getMainAbility(pokemonData));
  
  container.appendChild(image);
  container.appendChild(idInfo);
  container.appendChild(typeInfo);
  container.appendChild(abilityInfo);
}

function createInfoElement(label, value) {
  const element = document.createElement('p');
  element.innerHTML = `<strong>${label}:</strong> ${value}`;
  return element;
}

async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error('No se pudo obtener la información.');
  return response.json();
}

function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

function getTypes(data) {
  return data.types.map(t => t.type.name).join(', ');
}

function getMainAbility(data) {
  return data.abilities[0]?.ability.name || 'N/A';
}



document.addEventListener('DOMContentLoaded', init);