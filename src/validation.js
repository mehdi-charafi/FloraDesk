import { getPlants } from "./storage.js";

export function validation(form) {
   const REGEX = {
  name: /^[A-Za-zÀ-ÿ' -]{2,60}$/,
  scientificName: /^[A-Za-zÀ-ÿ×' .-]{2,80}$/,
  quantity: /^(0|[1-9]\d*)$/,
  unitPrice: /^(0|[1-9]\d*)([.,]\d{1,2})?$/,
  imageUrl: /^(https?:\/\/.+|(\.{1,2}\/)?[\w./-]+\.(png|jpe?g|webp|gif|svg))$/i,
};

const ERRORS = {
  name: {
    required: "Le nom commun est obligatoire.",
    pattern: "Le nom commun doit contenir entre 2 et 60 lettres, espaces ou tirets.",
  },
  scientificName: {
    pattern: "Le nom scientifique contient des caractères invalides.",
  },
  category: {
    required: "Veuillez sélectionner une catégorie.",
  },
  exposure: {
    required: "Veuillez sélectionner une exposition.",
  },
  quantity: {
    required: "La quantité est obligatoire.",
    pattern: "La quantité doit être un entier supérieur ou égal à 0.",
  },
  unitPrice: {
    required: "Le prix unitaire est obligatoire.",
    pattern: "Le prix unitaire doit être un nombre positif (ex. : 25 ou 25.50).",
  },
  imageUrl: {
    pattern: "L'URL ou le chemin d'image doit être valide (.png, .jpg, .webp, .gif, .svg).",
  },
};

let isValid = true
let FORM = new FormData(form)
FORM.forEach((value, key) => {
    if(!(key == "id")) {
          let errorField = form.elements[key].nextElementSibling
          
    let val = String(value || "").trim();
    console.log(val)
    if(val == ""){
        if(form.elements[key]?.required) {
          errorField.textContent = ERRORS[key].required
        isValid = false
        return
        } else {
          errorField.textContent = ""
        return
        }
    }
    if(key == "name") {
      if(getPlants().some(p=>p.name.toLowerCase().trim() === value.toLowerCase().trim())) {
        isValid = false
        errorField.textContent = "Cette plante existe déjà."
        return
      }
    }
    if(REGEX[key]) {
    if(!REGEX[key].test(val)) {
        isValid = false
        errorField.textContent = ERRORS[key].pattern
    } else {
        errorField.textContent = ""
    }
  } else {errorField.textContent = ""}
}}) 
return isValid
}
