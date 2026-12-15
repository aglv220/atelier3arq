/************************************************
#################################################
CARRUSELES DE IMAGENES / ELEMENTOS - VERSIÓN 1.0
#################################################
************************************************/

var testimonials_slider, proyects_slider, clients_slider;

/* CARRUSEL DE TESTIMONIOS */

if (testimonials_carousel.length != 0) {
  testimonials_slider = tns({
    container: CLASS_testimonials_carousel,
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
    gutter: 10,
  });
}

/* CARRUSEL DE PROYECTOS REALIZADOS */

if (proyects_carousel.length != 0) {
  proyects_slider = tns({
    container: CLASS_proyects_carousel,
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
    gutter: 20,
  });
}

/* CARRUSEL DE CLIENTES */

if (clients_carousel.length != 0) {
  clients_slider = tns({
    container: CLASS_clients_carousel,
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
}
