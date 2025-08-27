const BASE_URL = 'https://pokeapi.co/api/v2'

export async function fetchPokemons(limit = 20, offset = 0){
    const res = await fetch(`${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
    const data = await res.json();
    return data.results; 
}