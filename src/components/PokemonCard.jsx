import './PokemonCard.css'

function PokemonCard({ pokemon, selectPokemon }) {
    const number = '#' + String(pokemon.id).padStart(3, '0')

    return (
        <li>
            <button type="button" onClick={() => selectPokemon(pokemon)} className='pokemon-card'>
                <span className='pokemon-card-number'>{number}</span>
                <strong>{pokemon.name}</strong>
                <img src={pokemon.sprites.front_default} alt=""></img>
                <span>HP: {pokemon.stats[0].base_stat}</span>
            </button>
        </li>
    )
}

export default PokemonCard