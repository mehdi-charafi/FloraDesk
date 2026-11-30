import { loadPlants } from "./services/api.js";
import { getPlants, savePlants } from "./storage.js";
import { plantsRender, staticsRender } from "./ui.js";

//startup
async function startup() {
   let plants = await loadPlants()
   savePlants(plants)
   plantsRender()
   staticsRender()
}
startup()

//filter
let filter = document.querySelector("#category-filter")
console.log(filter)
filter.addEventListener("change", (e) => {
    let value = e.target.value
    if(value == "") {
        savePlants(loadPlants())
        plantsRender()
    }
    let plants = getPlants()
    plants = plants.filter(p => p.category == value)
    plantsRender(plants)
})


