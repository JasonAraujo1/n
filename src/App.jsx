import { useEffect, useState } from 'react'
import './App.css'
import fetchApiPok from './services/fetchApi.js' 

function App() {
  const [allPokemons, setAllPokemons] = useState([])

  useEffect(() => {
    async function onLoad() {
      const data = await fetchApiPok()
      setAllPokemons(data)
    }
    onLoad()
  }, [])

  console.log(allPokemons)

  return (
     <div>
      <h1>{allPokemons.name}</h1>
    </div>
  )
}

export default App
