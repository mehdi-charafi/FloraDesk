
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

export function getFilter() {
    let filter = JSON.parse(localStorage.getItem("filter")) || []
    return filter
}

export function saveFilter(arr) {
    localStorage.setItem("filter", JSON.stringify(arr))
}

export function getSort() {
    let sort = JSON.parse(localStorage.getItem("sort")) || ""
    return sort
}

export function saveSort(val) {
    localStorage.setItem("sort", JSON.stringify(val))
}