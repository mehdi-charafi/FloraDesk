import { getFilter, getPlants, getSearch, getSort } from "./storage.js";
import { plantsRender } from "./ui.js";
import {sortMode, filterMode, searchMode} from "./main.js"

export function Organisation(page) {
 let plants = getPlants()
 if(getFilter() && filterMode) plants = FILTER(plants, getFilter())
 if(getSearch() && searchMode) plants = SEARCH(plants, getSearch())
 if(getSort() && sortMode) plants = SORT(plants, getSort())
    else plants = SORT(plants, "name-asc")
 if(page)plantsRender(plants, page)
    else plantsRender(plants)
}

export function SORT(plants, value) {
if(value == "name-asc") {
        plants.sort((a,b)=> (a.name).localeCompare(b.name))
    } else if (value == "name-desc") {
        plants.sort((a,b)=> (b.name).localeCompare(a.name))
    } else if (value == "price-asc") {
        plants.sort((a,b)=> a.price - b.price)
    } else if (value == "price-desc") {
        plants.sort((a,b)=> b.price - a.price)
    } else if (value == "quantity-asc") {
        plants.sort((a,b)=> a.quantity - b.quantity)
    } else if (value == "quantity-desc") {
        plants.sort((a,b)=> b.quantity - a.quantity)
    }
    return plants
}

export function FILTER(plants, value) {
    let filtered = plants.filter(p=> p.category == value)
    return filtered
}

export function SEARCH(plants, value) {
    let match = plants.filter(p=> p.name.toLowerCase().includes(value.toLowerCase()))
    return match
}