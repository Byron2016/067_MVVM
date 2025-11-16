// src/model.js

// Usamos una función constructora para el Modelo.
export function Model() {
  const data = {};
  const listeners = [];

  // Métodos públicos
  this.getCurrentValue = function (attribute_name) {
    return data[attribute_name];
  };

  this.setCurrentValue = function (attribute_name, newValue) {
    data[attribute_name] = newValue;
    this.notify(attribute_name, newValue);
  };

  this.subscribe = function (callback) {
    listeners.push(callback);
  };

  this.notify = function (attribute_name, newValue) {
    listeners.forEach(function (listener) {
      listener(attribute_name, newValue);
    });
  };
}
