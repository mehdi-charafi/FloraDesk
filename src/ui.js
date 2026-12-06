import { loadWeather } from "./services/api.js"
import { getCity, getPlants } from "./storage.js"
import { invalid } from "./main.js"

export let currentPage = 1

export function plantsRender(arr, page = 1) {

    let plantsSection = document.querySelector("#plants-grid")
    showLoading()
    let plants = getPlants()
    if(arr)plants = arr
    if(plants.length == 0) {
      hideLoading()
      showEmpty()
      plantsSection.innerHTML = ""
      return
    }
    plants = paginateItems(plants, page)
    
        plantsSection.innerHTML = ""
    plants.forEach(p => {
  plantsSection.innerHTML += `<article data-plant-card class="rounded-2xl border border-[#e8ebe4] bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div class="relative h-48 bg-[#edf2e9]">
                  <img data-field="image" src="${p.image}" class="h-full w-full object-cover" alt="${p.name}" loading="lazy" />
                  <span id="critical" data-field="critical-badge" class="absolute left-3 top-3 ${p.quantity <= 5 ? '' : 'hidden'} rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-800">Stock critique</span>
                  <span data-field="category" class="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-700">${p.category}</span>
                </div>
                <div class="p-4">
                  <div class="flex items-start justify-between gap-3">
                    <div class="min-w-0">
                      <h3 data-field="name" class="truncate font-semibold text-slate-900">${p.name}</h3>
                      <p data-field="scientific-name" class="mt-0.5 truncate text-xs italic text-slate-500">${p.scientificName}</p>
                    </div>
                    <div class="flex shrink-0 gap-1">
                      <button type="button" data-action="edit" data-id="${p.id}" class="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-emerald-50 hover:text-emerald-800 focus-visible:outline-2 focus-visible:outline-emerald-700" aria-label="Modifier cette plante">
                        <svg viewBox="0 0 24 24" fill="none" class="size-4" aria-hidden="true"><path d="m14 5 5 5M4 20l4.3-.9L19 8.4a2.1 2.1 0 0 0-3-3L5.3 16.1 4 20Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                      </button>
                      <button type="button" data-action="delete" data-id="${p.id}" class="grid size-8 place-items-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-red-600" aria-label="Supprimer cette plante">
                        <svg viewBox="0 0 24 24" fill="none" class="size-4" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M5.5 7l1 13h11l1-13M9 7V4h6v3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                      </button>
                    </div>
                  </div>
                  <div class="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
                    <div>
                      <p class="text-[11px] font-medium uppercase tracking-wide text-slate-400">En stock</p>
                      <p class="mt-1 text-sm font-semibold text-slate-800"><span data-field="quantity">${p.quantity}</span> unités</p>
                    </div>
                    <p data-field="price" class="text-sm font-bold text-emerald-800">${p.price} DH</p>
                  </div>
                </div>
              </article>`;
});


    hideLoading()
    hideEmpty()
}

export function staticsRender() {
    let totalSection = document.querySelector("#kpi-references")
    let totalSection2 = document.querySelector("#sidebar-plant-count")
    let quantityTotalSection = document.querySelector("#kpi-quantity")
    let priceTotalSection = document.querySelector("#kpi-value")
    let criticalCount = document.querySelector("#critical-count")
    let plants = getPlants()
    let quantityTotal = plants.reduce((acc, curr) => {
        return acc + Number(curr.quantity)
    }, 0)
    let priceTotal = plants.reduce((acc, curr) => {
        return acc + (Number(curr.price) * Number(curr.quantity))
    }, 0)

    totalSection.textContent = plants.length
    totalSection2.textContent = plants.length
    quantityTotalSection.textContent = quantityTotal
    priceTotalSection.innerHTML = `
    ${priceTotal} <span class="text-base font-semibold text-slate-500">DH</span></p>
    ` 
    let ccount = 0
    for(let p of plants) {
      if(p.quantity <= 5)ccount++
    }
    criticalCount.textContent = ccount

}

//Weather statics
let temperature = document.querySelector("#weather-temperature")
let wind = document.querySelector("#weather-wind")
let rain = document.querySelector("#weather-rain")
let summary = document.querySelector("#weather-summary")

export async function weatherStatics(place) {
  if(!place) place = getCity()
  let data = await loadWeather(place)
console.log(invalid)
  if(!data && invalid) {
     showTopRightAlert("le nom de la ville est invalide", true)
     return false
  } else if (!data) {
    return false
  }
  temperature.textContent = data.temp
  wind.textContent = data.wind
  rain.textContent = data.rain
  summary.textContent = `${place.toUpperCase()} - Maroc : ${data.summary}`
  return true
}

// Form
let dialogForm = document.querySelector("#plant-dialog")

export function openForm() {
    dialogForm.showModal()
}
export function closeForm() {
    dialogForm.close()
}

// Loading & Errors
let empty = document.querySelector("#inventory-empty")
let loading = document.querySelector("#inventory-status")
export function showLoading() {
  loading.classList.remove("hidden")
}

export function hideLoading() {
  loading.classList.add("hidden")
}

export function showEmpty() {
  empty.classList.remove("hidden")
}

export function hideEmpty() {
  empty.classList.add("hidden")
}


// Confirmation
let dialogConfirm = document.querySelector("#delete-plant-dialog")
export function showConfirmation() { 
  console.trace(showConfirmation)
    dialogConfirm.showModal()
}

export function hideConfirmation() {
   dialogConfirm.close()
}

//Pagination
export function paginateItems(items, page = 1, pageSize = 20) {
  let maxPage = Math.max(1, Math.ceil(items.length / pageSize))
  if(page > maxPage)page = maxPage
  if(page < 1)page = 1
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  let indicator = document.querySelector("#page-indicator")
  indicator.textContent = `Page ${page} / ${maxPage}`
  currentPage = page
  return items.slice(start, end);
}



// show alert 
let toastTimeout;
let hideTimeout;

export function showTopRightAlert(message, warn) {
  
    let toast = document.createElement("div");
    if(warn) {
    toast.className = "fixed top-20 right-5 z-40 hidden max-w-sm rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-medium text-red-800 shadow-lg opacity-0 transition-all duration-200";
    } else {
toast.className = "fixed top-20 right-5 z-50 hidden max-w-sm rounded-xl border border-emerald-200 bg-white px-4 py-3 text-sm font-medium text-slate-800 shadow-lg opacity-0 transition-all duration-200";
    }
  document.body.appendChild(toast);
  clearTimeout(toastTimeout);
  clearTimeout(hideTimeout);

  toast.textContent = message;
  toast.classList.remove("hidden");

  requestAnimationFrame(() => {
    toast.classList.remove("opacity-0");
  });

  toastTimeout = setTimeout(() => {
    toast.classList.add("opacity-0");
    hideTimeout = setTimeout(() => {
      toast.classList.add("hidden");
    }, 200);
  }, 3000);
}


