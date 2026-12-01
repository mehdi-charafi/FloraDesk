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

export function modifyPlant(id, obj) {
    let plants = getPlants()
    let index = plants.findIndex(p=> p.id == id)
    if(index == -1)return
    plants[index] = obj
    savePlants(plants)

}