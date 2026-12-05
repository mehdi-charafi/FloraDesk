import { Organisation } from "./Organisation.js";
import { loadPlants } from "./services/api.js";
import { addPlant, getFilter, getPlants, getSort, modifyPlant, saveCity, saveFilter, savePlants, saveSearch, saveSort } from "./storage.js";
import { closeForm, hideConfirmation, openForm, paginateItems, plantsRender, showConfirmation, showEmpty, showLoading, staticsRender , weatherStatics, currentPage, showTopRightAlert} from "./ui.js";
import { validation } from "./validation.js";

export let sortMode = false
export let filterMode = false
export let searchMode = false
let editMode = false

//startup
async function startup() {
   let plants = getPlants()
   if(plants.length == 0) {
  plants = await loadPlants()
   savePlants(plants)
   }
   Organisation()
   staticsRender()
   weatherStatics()
}
startup()
let deleteId = ""

//filter
let filter = document.querySelector("#category-filter")
filter.addEventListener("change", (e) => {
    let value = e.target.value
    if(value == "") {
        filterMode = false
        Organisation()
        return
    }
    filterMode = true
    saveFilter(value)
    Organisation()
})

//sort
let sort = document.querySelector("#sort-select")
sort.addEventListener("change", (e)=> {
    let value = e.target.value
    sortMode = true
    saveSort(value)
   Organisation()
    
})



//search
let search = document.querySelector("#plant-search")
search.addEventListener("input", (e)=> {
    let value = e.target.value
    if(value.trim() === "") {
        searchMode = false
        Organisation() 
        return
    }
    searchMode = true
    saveSearch(value)
        Organisation()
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
    else addPlant(plant)
   
    
    form.reset()
    closeForm()
    Organisation()
    staticsRender()
    if(editMode) showTopRightAlert("La plant est modifiée")
    else showTopRightAlert("la plante est ajoutée")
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
        deleteId = id
        showConfirmation()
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
        editMode = true
        }
        
        
    });
    
    
    //Weather
    let weatherForm = document.querySelector("#weather-form")
    weatherForm.addEventListener("submit", async (e)=>{
       e.preventDefault()
       let value = weatherForm.city.value
        if(await weatherStatics(value))saveCity(value)
        weatherForm.reset()
    })

    // Confirmation popup
    let cancelDeletion = document.querySelector("#cancel-delete-button")
    cancelDeletion.addEventListener("click", ()=> hideConfirmation())

    let confirmDeletion = document.querySelector("#confirm-delete-button")
    confirmDeletion.addEventListener("click", ()=> {
        let plants = getPlants()
        plants = plants.filter(p=> p.id != deleteId)
        savePlants(plants)
        hideConfirmation()
        Organisation()
        staticsRender()
        showTopRightAlert("la plant est suprimé")
    }
    )

    //pagination
    let pagination = document.querySelector("#pagination")
    pagination.addEventListener("click", (e)=> {
        if(e.target.closest("#next-page")) Organisation(currentPage + 1)
        if(e.target.closest("#prev-page")) Organisation(currentPage - 1)
    })