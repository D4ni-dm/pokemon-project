import './PokemonDetails.css'

function PokemonDetails({ pokemon }) {
    return (
        <div className="pokemon-details">
            <h3>{pokemon.name}</h3>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}></img>
            <p>HP: {pokemon.stats[0].base_stat}</p>
        </div>
    )
}

export default PokemonDetails