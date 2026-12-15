import { useState } from 'react'
import './GetForm.css'

function GetForm({ getPokemons }) {
    const [from, setFrom] = useState(1)
    const [to, setTo] = useState(10)

    function handleSubmit(e) {
        e.preventDefault()
        getPokemons(Number(from), Number(to))
    }

    return (
        <form onSubmit={handleSubmit} className='get-form'>
            <label htmlFor='from'>Desde</label>
            <input type='number' id='from' min={1} value={from} onChange={(e) => setFrom(e.target.value)} />
            <label htmlFor='to'>Hasta</label>
            <input type='number' id='to' min={1} value={to} onChange={(e) => setTo(e.target.value)} />
            <button type='submit'>Ver pokémon</button>
        </form>
    )
}

export default GetForm