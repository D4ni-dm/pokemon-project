import { useEffect, useState } from "react"
import PokemonCard from "./PokemonCard"
import './PokemonList.css'
import GetForm from "./GetForm"

async function fetchPokemon(index) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${index}`)
    const data = await res.json()
    return data
}

function PokemonList({ selectPokemon }) {
    const [pokemons, setPokemons] = useState([])
    const [loading, setLoading] = useState(true)

    async function getPokemons(from, to) {
        setLoading(true)
        const pokemonList = []
        for (let i = from; i <= to; i++) {
            const pokemon = await fetchPokemon(i)
            pokemonList.push(pokemon)
        }
        setPokemons(pokemonList)
        setLoading(false)
    }

    useEffect(() => {
        // Carga inicial. setLoading(true) no re-renderiza (loading ya empieza en true);
        // el resto de setState ocurre tras los await de la API.
        // eslint-disable-next-line react-hooks/set-state-in-effect        
        getPokemons(1, 10)
    }, [])

    const pokemonCards = pokemons.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} selectPokemon={selectPokemon} />)

    return (
        <>
            <GetForm getPokemons={getPokemons} />
            {
                loading ? 
                <p role="status" className="loading">Cargando pokémon...</p> : 
                <ul className="pokemon-list">
                    {pokemonCards}
                </ul>
            }
        </>
    )
}

export default PokemonList