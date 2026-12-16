import './PokemonDetails.css'

function PokemonDetails({ pokemon }) {
    const number = '#' + String(pokemon.id).padStart(3, '0')

    return (
        <div className="pokemon-details">
            <span className='pokemon-details-number'>{number}</span>
            <h3>{pokemon.name}</h3>
            <img src={pokemon.sprites.front_default} alt={pokemon.name}></img>
            <p>HP: {pokemon.stats[0].base_stat}</p>
        </div>
    )
}

export default PokemonDetails