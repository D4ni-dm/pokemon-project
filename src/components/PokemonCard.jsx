import './PokemonCard.css'

function PokemonCard({ pokemon, selectPokemon }) {
    return (
        <li>
            <button type="button" onClick={() => selectPokemon(pokemon)} className='pokemon-card'>
                <strong>{pokemon.name}</strong>
                <img src={pokemon.sprites.front_default} alt=""></img>
                <span>HP: {pokemon.stats[0].base_stat}</span>
            </button>
        </li>
    )
}

export default PokemonCard