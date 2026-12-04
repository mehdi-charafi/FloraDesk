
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
    let filter = sessionStorage.getItem("filter") || ""
    return filter
}

export function saveFilter(val) {
    sessionStorage.setItem("filter", val)
}

export function getSort() {
    let sort = sessionStorage.getItem("sort") || ""
    return sort
}

export function saveSort(val) {
    sessionStorage.setItem("sort", val)
}

export function getSearch() {
    let search = sessionStorage.getItem("search") || ""
    return search
}

export function saveSearch(val) {
    sessionStorage.setItem("search", val)
}

export function getCity() {
    let city = localStorage.getItem("city") || ""
    return city
}

export function saveCity(val) {
    localStorage.setItem("city", val)
}