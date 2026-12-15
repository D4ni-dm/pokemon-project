import { useState } from 'react'
import './GetForm.css'

function GetForm({ getPokemons }) {
    const [from, setFrom] = useState(1)
    const [to, setTo] = useState(10)
    const [error, setError] = useState('')

    function handleSubmit(e) {
        e.preventDefault()
        const start = Number(from)
        const end = Number(to)
        if (!(start >= 1 && start <= end && Number.isInteger(start) && Number.isInteger(end))) {
            setError('Introduce números enteros mayores o iguales que 1, y que "Desde" no sea mayor que "Hasta".')
            return
        }
        setError('')
        getPokemons(start, end)
    }

    return (
        <form onSubmit={handleSubmit} className='get-form'>
            <label htmlFor='from'>Desde</label>
            <input type='number' id='from' min={1} value={from} onChange={(e) => setFrom(e.target.value)} />
            <label htmlFor='to'>Hasta</label>
            <input type='number' id='to' min={1} value={to} onChange={(e) => setTo(e.target.value)} />
            <button type='submit'>Ver pokémon</button>
            {error && <p role='alert' className='get-form-error'>{error}</p>}
        </form>
    )
}

export default GetForm