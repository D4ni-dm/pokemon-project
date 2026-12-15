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

    async function getPokemons(from, to) {
        const pokemonList = []
        for (let i = from; i <= to; i++) {
            const pokemon = await fetchPokemon(i)
            pokemonList.push(pokemon)
        }
        setPokemons(pokemonList)
    }

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- el setState ocurre de forma asíncrona, tras los await de la API
        getPokemons(1, 10)
    }, [])

    const pokemonCards = pokemons.map((pokemon) => <PokemonCard key={pokemon.id} pokemon={pokemon} selectPokemon={selectPokemon} />)

    return (
        <>
            <GetForm getPokemons={getPokemons} />
            <ul className="pokemon-list">
                {pokemonCards}
            </ul>
        </>
    )
}

export default PokemonList