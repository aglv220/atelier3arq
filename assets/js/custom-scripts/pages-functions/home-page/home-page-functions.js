/*****************************************
##########################################
FUNCIONES PARA LA HOME-PAGE - VERSIÓN 1.0
##########################################
*****************************************/

/* =========== CARRUSELES DE IMAGENES =========== */

/* CARRUSEL DE TESTIMONIOS */

var testimonials_slider = tns({
  container: ".testimonials-slider",
  items: 1,
  mouseDrag: true,
  center: true,
  controls: false,
  controlsPosition: "bottom",
  controlsText: ["<", ">"],
  nav: true,
  navPosition: "bottom",
  speed: 1000,
  autoplay: false,
  autoplayTimeout: 2000,
  autoplayButton: false,
  autoplayButtonOutput: false,
  freezable: false,
  loop: true,
  gutter: 10
});

/* CARRUSEL DE PROYECTOS REALIZADOS */

var proyects_slider = tns({
  container: ".proyects-slider",
  items: 1,
  mouseDrag: true,
  center: true,
  controls: false,
  controlsPosition: "bottom",
  controlsText: ["<", ">"],
  nav: true,
  navPosition: "bottom",
  speed: 1000,
  autoplay: false,
  autoplayTimeout: 2000,
  autoplayButton: false,
  autoplayButtonOutput: false,
  freezable: false,
  loop: true,
  gutter: 20
});

/* CARRUSEL DE CLIENTES */

var clients_slider = tns({
  container: ".clients-slider",
  items: 3,
  mouseDrag: true,
  center: true,
  controls: false,
  controlsPosition: "bottom",
  controlsText: ["<", ">"],
  nav: false,
  speed: 1000,
  autoplay: true,
  autoplayTimeout: 2000,
  autoplayButton: false,
  autoplayButtonOutput: false,
  freezable: false,
  loop: true,
  responsive: {
    640: {
      edgePadding: 20,
      gutter: 20,
      items: 2,
    },
    700: {
      gutter: 30,
    },
    900: {
      items: 3,
    },
    350: {
      edgePadding: 5,
      gutter: 50,
      items: 2,
    },
  },
});
