// src/main.js
import "./style.css";

import { Model } from "./model.js";
import { ViewModel } from "./viewmodel.js";
import { generateAppHTML } from "./view_components.js";

// 1. Crear el modelo e inicializar datos
const personModel = Model();
personModel.setCurrentValue("firstname", "Nabil");
personModel.setCurrentValue("lastname", "Bouab");

// 2. Crear el ViewModel
const personViewModel = ViewModel(personModel);

// Esperar a que la estructura DOM esté lista para manipular elementos
document.addEventListener("DOMContentLoaded", () => {
  // 3. Inyectar el HTML de la aplicación en el contenedor '#app'
  const appContainer = document.getElementById("app");
  if (appContainer) {
    appContainer.innerHTML = generateAppHTML();
  } else {
    console.error("No se encontró el contenedor '#app'.");
    return;
  }

  // 4. Enlazar los elementos de la vista recién inyectada

  // Enlaces para Firstname
  const firstnameInput = document.getElementById("firstname");
  const firstnameLabel = document.getElementById("firstname_label");
  personViewModel.bind(firstnameInput, "firstname");
  personViewModel.bind(firstnameLabel, "firstname");

  // Enlaces para Lastname
  const lastnameInput = document.getElementById("lastname");
  const lastnameLabel = document.getElementById("lastname_label");
  personViewModel.bind(lastnameInput, "lastname");
  personViewModel.bind(lastnameLabel, "lastname");

  console.log("MVVM inicializado con Patrón Fábrica y módulos ES6.");
});
