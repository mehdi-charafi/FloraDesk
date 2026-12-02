import { loadPlants } from "./services/api.js";
import { addPlant, getFilter, getPlants, getSort, modifyPlant, saveFilter, savePlants, saveSort } from "./storage.js";
import { closeForm, openForm, plantsRender, showEmpty, showLoading, staticsRender , weatherStatics} from "./ui.js";
import { validation } from "./validation.js";

//startup
async function startup() {
   let plants = getPlants()
   if(plants.length == 0) {
  plants = await loadPlants()
   savePlants(plants)
   }
   plants = SORT(plants, "name-asc")
   plantsRender(plants)
   staticsRender()
   weatherStatics()
}
startup()
let editMode = false
let filterMode = false
let sortMode = false

//filter
let filter = document.querySelector("#category-filter")
filter.addEventListener("change", (e) => {
    let value = e.target.value
    if(value == "") {
        filterMode = false
        plantsRender()
        return
    }
    let plants = getPlants()
    plants = plants.filter(p => p?.category == value)
    saveFilter(plants)
    if(sortMode)SORT(plants, getSort())
    plantsRender(plants)
    filterMode = true
})

//sort
let sort = document.querySelector("#sort-select")
sort.addEventListener("change", (e)=> {
    let value = e.target.value
    let plants = getPlants()
    if(filterMode) {
        plants = getFilter()
    }
    plants = SORT(plants, value)
    saveSort(value)
    plantsRender(plants)
    sortMode = true
})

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

//search
let search = document.querySelector("#plant-search")
search.addEventListener("keydown", (e)=> {
    if(!(e.key === "Enter"))return
    let plants = getPlants()
    let value = e.target.value
    if(value.trim() === "") {
        plantsRender()
        return
    }
    if(filterMode) {
        plants = getFilter()
    }
        let match = plants.filter(p => p.name.toLowerCase().trim() === value.toLowerCase().trim())
        plantsRender(match)
})


//form
let form = document.querySelector("#plant-form")
let openBtn = document.querySelector("#add-plant-button")
let openBtn2 = document.querySelector("#empty-btn")
openBtn.addEventListener("click", () => openForm())
openBtn2.addEventListener("click", () => openForm())
form.addEventListener("click", (e)=> {
    if(e.target.closest(".close"))closeForm()
})
form.addEventListener("submit", (e)=> {
    e.preventDefault()
   if(validation(form)) {
   let plant = {
  id: form.elements.id.value.trim() || `plt-${Date.now()}`,
  name: form.elements.name.value.trim(),
  scientificName: form.elements.scientificName.value.trim(),
  category: form.elements.category.value.trim(),
  exposition: form.elements.exposure.value.trim(),
  watering: "",
  quantity: Number(form.elements.quantity.value.trim()),
  price: Number(form.elements.unitPrice.value.trim()),
  image: form.elements.imageUrl.value.trim()
};
    if(editMode)modifyPlant(plant.id, plant)
    else {
    if(!(getPlants().some(p=> p.name.toLowerCase().trim() === plant.name.toLowerCase().trim())))addPlant(plant)
    else window.alert("Cette plante existe déjà.")
    }
    form.reset()
    closeForm()
    plantsRender()
    editMode = false
   }
})


//edit + remove
let plantsSection = document.querySelector("#plants-grid")
plantsSection.addEventListener("click", (e)=> {
    if(!e.target.closest("button"))return
    let btn = e.target.closest("button")
    let plants = getPlants()
    if(btn.getAttribute("data-action") == "delete") {
        let id = btn.getAttribute("data-id")
         plants = plants.filter(p => p.id !== id) 
        savePlants(plants)
        plantsRender()
        } else if(btn.getAttribute("data-action") == "edit") {
        let id = btn.getAttribute("data-id")
        let form = document.querySelector("#plant-form")
        let selected = plants.find(p => p.id === id)
        
        //form fill
        form.elements.id.value = selected.id
        form.elements.name.value = selected.name
        form.elements.scientificName.value = selected.scientificName
        form.elements.category.value = selected.category
        form.elements.exposure.value = selected.exposition
        form.elements.quantity.value = selected.quantity
        form.elements.unitPrice.value = selected.price
        form.elements.imageUrl.value = selected.image
        openForm()
        }
        
        editMode = true
    });
    
    
    //Weather
    let weatherForm = document.querySelector("#weather-form")
    weatherForm.addEventListener("submit", (e)=>{
       e.preventDefault()
        weatherStatics(weatherForm.city.value)
    })