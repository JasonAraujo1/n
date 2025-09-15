export default async function fetchApiPok() {
  try {
    const response = await fetch("https://pokeapi.co/api/v2/pokemon/ditto")
    const data = await response.json()
    return data
  } catch (error) {
    console.log("erro no fetch", error)
  }
}
