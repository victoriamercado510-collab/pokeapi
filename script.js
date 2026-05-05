// Elementos del DOM
const pokeImg = document.getElementById('poke-img');
const pokeId = document.getElementById('poke-id');
const pokeName = document.getElementById('poke-name');
const pokeTypes = document.getElementById('poke-types');
const pokeStats = document.getElementById('poke-stats');
const searchInput = document.getElementById('pokemon-input');
const searchBtn = document.getElementById('search-btn');

// Mapeo de tipos al español y su color (CSS class)
const typeMapping = {
    normal: { es: 'normal', clase: 'type-normal' },
    fire: { es: 'fuego', clase: 'type-fire' },
    water: { es: 'agua', clase: 'type-water' },
    grass: { es: 'planta', clase: 'type-grass' },
    electric: { es: 'eléctrico', clase: 'type-electric' },
    ice: { es: 'hielo', clase: 'type-ice' },
    fighting: { es: 'lucha', clase: 'type-fighting' },
    poison: { es: 'veneno', clase: 'type-poison' },
    ground: { es: 'tierra', clase: 'type-ground' },
    flying: { es: 'volador', clase: 'type-flying' },
    psychic: { es: 'psíquico', clase: 'type-psychic' },
    bug: { es: 'bicho', clase: 'type-bug' },
    rock: { es: 'roca', clase: 'type-rock' },
    ghost: { es: 'fantasma', clase: 'type-ghost' },
    dragon: { es: 'dragón', clase: 'type-dragon' },
    dark: { es: 'siniestro', clase: 'type-dark' },
    steel: { es: 'acero', clase: 'type-steel' },
    fairy: { es: 'hada', clase: 'type-fairy' }
};

// Traducción de estadísticas
const statNames = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defensa',
    'special-attack': 'At. Esp.',
    'special-defense': 'Def. Esp.',
    speed: 'Velocidad'
};

// Función para buscar Pokémon
async function searchPokemon(query) {
    if (!query.trim()) return;
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query.toLowerCase()}`);
        if (!response.ok) throw new Error('No encontrado');
        const data = await response.json();
        renderPokemon(data);
    } catch (error) {
        console.error("Error buscando Pokémon:", error);
        notFound();
    }
}

// Renderizar datos en la Pokédex
function renderPokemon(data) {
    // Imagen (artwork oficial si existe)
    const imgUrl = data.sprites.other?.['official-artwork']?.front_default || data.sprites.front_default;
    pokeImg.src = imgUrl;
    pokeImg.alt = data.name;
    
    // ID formateado
    pokeId.textContent = `Nº ${data.id.toString().padStart(3, '0')}`;
    
    // Nombre
    pokeName.textContent = data.name;
    
    // Tipos (con clases de color)
    pokeTypes.innerHTML = '';
    data.types.forEach(t => {
        const typeName = t.type.name;
        const typeInfo = typeMapping[typeName] || { es: typeName, clase: 'type-normal' };
        const span = document.createElement('span');
        span.className = `type-badge ${typeInfo.clase}`;
        span.textContent = typeInfo.es.toUpperCase();
        pokeTypes.appendChild(span);
    });
    
    // Estadísticas
    pokeStats.innerHTML = '';
    data.stats.forEach(stat => {
        const statName = stat.stat.name;
        const statValue = stat.base_stat;
        const row = document.createElement('div');
        row.className = 'stat-row';
        row.innerHTML = `<span>${statNames[statName] || statName}</span><span>${statValue}</span>`;
        pokeStats.appendChild(row);
    });
}

// Mostrar error
function notFound() {
    // Imagen de un signo de interrogación o limpiar la actual
    pokeImg.src = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/0.png'; 
    pokeId.textContent = 'Nº ???';
    pokeName.textContent = 'No encontrado';
    pokeTypes.innerHTML = '<span class="type-badge" style="background:gray;">???</span>';
    pokeStats.innerHTML = '<div class="stat-row"><span>Sin datos</span><span>0</span></div>';
}

// Eventos
searchBtn.addEventListener('click', () => searchPokemon(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchPokemon(searchInput.value);
});

// Cargar un Pokémon por defecto (Pikachu)
searchPokemon('pikachu');