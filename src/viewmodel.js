// src/viewmodel.js

// Implementación del ViewModel usando el Patrón Fábrica.

export function ViewModel(model) {
  // Método que establece el enlace bidireccional (binding)
  const bind = function (view_element, model_element) {
    // 1. Inicialización (Modelo -> Vista)
    view_element.value = model.getCurrentValue(model_element);

    // 2. Suscripción a Cambios del Modelo (Modelo -> Vista)
    model.subscribe(function (attribute_name, newValue) {
      // Actualiza todos los elementos enlazados por el atributo 'name'
      document
        .querySelectorAll(`[name="${attribute_name}"]`)
        .forEach(function (elem) {
          elem.value = newValue;
        });
    });

    // 3. Escucha de Eventos de la Vista (Vista -> Modelo)
    view_element.addEventListener("input", function () {
      model.setCurrentValue(view_element.name, view_element.value);
    });
  };

  // Retornamos la interfaz pública
  return {
    bind,
  };
}
