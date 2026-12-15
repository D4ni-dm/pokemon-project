import { useEffect, useState } from "react"
import PokemonCard from "./PokemonCard"
import './PokemonList.css'

async function fetchPokemon(index) {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${index}`)
    const data = await res.json()
    return data
}

function PokemonList({ selectPokemon }) {
    const [pokemons, setPokemons] = useState([])

    async function getPokemons(quantity) {
        const pokemonList = []
        for (let i = 1; i <= quantity; i++) {
            const pokemon = await fetchPokemon(i)
            pokemonList.push(pokemon)
        }
        setPokemons(pokemonList)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- el setState ocurre de forma asíncrona, tras los await de la API
        getPokemons(10)
    }, [])

    const pokemonCards = pokemons.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} selectPokemon={selectPokemon} />)

    return (
        <ul className="pokemon-list">
            {pokemonCards}
        </ul>
    )
}

export default PokemonList