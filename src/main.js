import { loadPlants } from "./services/api.js";
import { addPlant, getPlants, savePlants } from "./storage.js";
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
    console.log(plant)
    addPlant(plant)
    form.reset()
closeForm()
    plantsRender()
   }
})