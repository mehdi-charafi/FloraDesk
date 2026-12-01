import { loadPlants } from "./services/api.js";
import { addPlant, getPlants, modifyPlant, savePlants } from "./storage.js";
import { closeForm, openForm, plantsRender, staticsRender } from "./ui.js";
import { validation } from "./validation.js";

//startup
async function startup() {
   let plants = getPlants()
   if(plants.length == 0) {
  plants = await loadPlants()
   savePlants(plants)
   }
   plantsRender()
   staticsRender()
}
startup()
let editMode = false

//filter
let filter = document.querySelector("#category-filter")
filter.addEventListener("change", (e) => {
    let value = e.target.value
    if(value == "") {
        plantsRender()
        return
    }
    let plants = getPlants()
    plants = plants.filter(p => p.category == value)
    plantsRender(plants)
})


//form
let form = document.querySelector("#plant-form")
let openBtn = document.querySelector("#add-plant-button")
openBtn.addEventListener("click", () => openForm())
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
    
    if(!editMode)addPlant(plant)
    else modifyPlant(plant.id, plant)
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
        }
        openForm()
        editMode = true
    });
    
