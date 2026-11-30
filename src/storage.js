export function getPlants() {
    let plants = JSON.parse(localStorage.getItem("plants")) || []
    return plants
}

export function savePlants(arr) {
    localStorage.setItem("plants", JSON.stringify(arr))
}

export function addPlant(obj) {
    let plants = getPlants()
    plants.push(obj)
    savePlants(plants)
}