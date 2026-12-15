import './PokemonCard.css'

function PokemonCard({ pokemon, selectPokemon }) {
    return (
        <li className='pokemon-card' onClick={() => selectPokemon(pokemon)}>
            <h2>{pokemon.name}</h2>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}></img>
            <p>HP: {pokemon.stats[0].base_stat}</p>
        </li>
    )
}

export default PokemonCard