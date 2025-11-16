// src/viewmodel.js

// Se mantiene el patrón IIFE, pero usando 'const' para la variable exportada.
export const ViewModel = (function () {
  const viewModel = function (model) {
    this.bind = function (view_element, model_element) {
      view_element.value = model.getCurrentValue(model_element);

      model.subscribe(function (attribute_name, newValue) {
        // Usamos querySelectorAll para buscar elementos por nombre
        document
          .querySelectorAll(`[name="${attribute_name}"]`)
          .forEach(function (elem) {
            elem.value = newValue;
          });
      });

      view_element.addEventListener("input", function () {
        model.setCurrentValue(view_element.name, view_element.value);
      });
    };
  };

  return viewModel;
})();
