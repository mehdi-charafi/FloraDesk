export async function loadPlants() {
    try {
        let reponse = await fetch("plants.json")
        if(!reponse.ok) throw new Error(reponse.status)
        let parsed = await reponse.json()
        let data = parsed.plants
        return data
    } catch(err) {
        console.log(`Fetch failed: ${err}`)
    }
}