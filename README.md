# Pokémon Project

Catálogo interactivo de Pokémon hecho con React que consulta datos reales de [PokeAPI](https://pokeapi.co/). Permite ver los Pokémon como tarjetas, seleccionar uno para verlo en detalle y elegir qué rango de identificadores consultar.

**[Ver demo](https://d4ni-dm.github.io/pokemon-project/)**

![Captura de la aplicación](docs/captura.png)

## Funcionalidades

- Catálogo de tarjetas con número, nombre, imagen y puntos de vida (HP), cargado desde la API.
- Selección de un Pokémon para mostrarlo destacado en un panel de detalle.
- Formulario para consultar un rango de identificadores (por ejemplo, del 30 al 35), con validación y mensaje de error.
- Indicador de carga mientras llegan los datos.
- Diseño adaptable a móvil y tarjetas utilizables con teclado.

## Tecnologías

- React 19
- Vite
- JavaScript
- CSS (una hoja por componente y variables CSS)
- PokeAPI
- GitHub Actions y GitHub Pages para el despliegue

## Qué he practicado

- Componentes funcionales, props y paso de funciones entre niveles (prop drilling).
- Estado con `useState` y efectos con `useEffect`.
- Peticiones con `fetch`, primero con promesas (`then`) y después con `async/await`.
- Listas con `map()` y `key`, y renderizado condicional.
- Formularios con inputs controlados, `onSubmit` y `preventDefault()`.
- Accesibilidad: HTML semántico, labels asociados, botones navegables con teclado y `role="status"`/`role="alert"`.
- Diseño con variables CSS, transiciones, Grid y Flexbox.
- Trabajo con ramas en Git y despliegue automático con GitHub Actions.

## Instalación

Necesitas Node.js instalado.

```bash
git clone https://github.com/D4ni-dm/pokemon-project.git
cd pokemon-project
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente `http://localhost:5173/pokemon-project/`).

## Estructura

```
src/
├── App.jsx                 # Estado del Pokémon seleccionado y panel de detalle
└── components/
    ├── PokemonList.jsx     # Peticiones a la API y lista de tarjetas
    ├── PokemonCard.jsx     # Tarjeta de un Pokémon
    ├── PokemonDetails.jsx  # Detalle del Pokémon seleccionado
    └── GetForm.jsx         # Formulario de rango
```

## Posibles mejoras

- Cargar los Pokémon en paralelo con `Promise.all` en lugar de uno detrás de otro, para que la carga sea más rápida.
- Mostrar más datos, como los tipos o las estadísticas completas.
- Marcar visualmente la tarjeta seleccionada.
