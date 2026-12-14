/*****************************************************************
##################################################################
OBSERVADOR PARA ANIMACIONES DE APARICIÓN DE ELEMNTOS - VERSIÓN 1.0
##################################################################
******************************************************************/

// opciones del observador
const animations_observer_options = {
  root: null,
  rootMargin: "0px",
  threshold: 0.1,
};

// Función del observador que se ejecuta al llamarlo
const observer_animations = new IntersectionObserver(
  (elements, observer_animations) => {
    elements.forEach((elem) => {
      if (elem.isIntersecting) {
        // añadir clase 'is-visible' cuando sea visible
        elem.target.classList.add("is-visible");

        // dejar de ejecutar el observador
        observer_animations.unobserve(elem.target);
      }
    });
  },
  animations_observer_options,
);

// Marcar el elemento o clase que desencadenará el observador
const fadeinup_elements = document.querySelectorAll(".fade-in-up");

const fadeindown_elements = document.querySelectorAll(".fade-in-down");

const fadeinright_elements = document.querySelectorAll(".fade-in-right");

const fadeinleft_elements = document.querySelectorAll(".fade-in-left");

// Ejecutar la funcionalidad del observador

fadeinup_elements.forEach((elem) => {
  observer_animations.observe(elem);
});

fadeindown_elements.forEach((elem) => {
  observer_animations.observe(elem);
});

fadeinright_elements.forEach((elem) => {
  observer_animations.observe(elem);
});

fadeinleft_elements.forEach((elem) => {
  observer_animations.observe(elem);
});
