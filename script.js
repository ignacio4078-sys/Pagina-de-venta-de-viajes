import { barcelona, roma, paris, londres } from "./ciudades.js";

// DOM
let enlaces = document.querySelectorAll('a');
let tituloElemento = document.getElementById('titulo');
let subTituloElemento = document.getElementById('subtitulo');
let parrafoElemento = document.getElementById('parrafo');
let precioElemento = document.getElementById('precio');
let card = document.getElementById('card');

// Mapeo de ciudad → imagen
const imagenesCiudades = {
    'Barcelona': 'img/barcelona.jpg',
    'Roma': 'img/roma.jpg',
    'Paris': 'img/paris.webp',
    'Londres': 'img/londres.jpg'
};

enlaces.forEach(function (enlace) {
    enlace.addEventListener('click', function () {

        // Quitar active 
        enlaces.forEach(function (el) {
            el.classList.remove('active');
        });

        // Agregar active al clickeado
        this.classList.add('active');

        // Texto limpio
        let nombreCiudad = this.textContent.trim();

        // Obtener datos de la ciudad
        let contenido = obtenerContenido(nombreCiudad);

        if (contenido) {
            tituloElemento.innerHTML = contenido.titulo;
            subTituloElemento.innerHTML = contenido.subtitulo;
            parrafoElemento.innerHTML = contenido.parrafo;
            precioElemento.innerHTML = contenido.precio;

        // Cambiar fondo del body
            const url = imagenesCiudades[nombreCiudad];
        if (url) {
            document.body.style.backgroundImage = `url("${url}")`;
        } else {
            console.error("No hay imagen para:", nombreCiudad);
            document.body.style.backgroundImage = "none";
    }
}


    });
});

function obtenerContenido(enlace) {
    let contenido = {
        'Barcelona': barcelona,
        'Roma': roma,
        'Paris': paris,
        'Londres': londres
    };
    return contenido[enlace];
}
