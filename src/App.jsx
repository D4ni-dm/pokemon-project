import { useState } from 'react'
import './App.css'
import PokemonList from './components/PokemonList'
import PokemonDetails from './components/PokemonDetails'

function App() {
  const [selectedPokemon, setSelectedPokemon] = useState(null)

  return (
    <>
      <h1>Lista de Pokémon</h1>
      {selectedPokemon && (
        <section>
          <h2>Pokémon seleccionado</h2>
          <PokemonDetails pokemon={selectedPokemon} />
        </section>
      )}
      <PokemonList selectPokemon={setSelectedPokemon} />
    </>
  )
}

export default App
