import { useState, useEffect } from "react"

function PokemonCard() {
    const [pokemon, setPokemon] = useState({})

    useEffect(() => {
        fetch('https://pokeapi.co/api/v2/pokemon/1').then((res) => res.json()).then((data) => {
            setPokemon(data)
            console.log(data)
        })
    }, [])

    if (!pokemon.id) {
        return(<li>Cargando...</li>)
    }

    return (
        <li>
            <h2>{pokemon.name}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}></img>
            <p>HP: {pokemon.stats[0].base_stat}</p>
        </li>
    )
}

export default PokemonCard