
document.addEventListener("DOMContentLoaded", function () {


    
var imagenes = [
{ id: 1, titulo: "Viaje 1", url: "viajes/viajes-1.jpg", categoria: "mar" },
{ id: 2, titulo: "Viaje 2", url: "viajes/viajes-2.jpg", categoria: "mar" },
{ id: 3, titulo: "Viaje 3", url: "viajes/viajes-3.jpg", categoria: "mar" },

{ id: 4, titulo: "Edificio 1", url: "viajes/viajes-4.jpg", categoria: "edificio" },
{id: 5, titulo: "Edificio 2", url: "viajes/viajes-5.jpg", categoria: "edificio" },

{ id: 6, titulo: "Señal 1", url: "viajes/viajes-6.jpg", categoria: "senales" },

{ id: 7, titulo: "Arena 1", url: "viajes/viajes-7.jpg", categoria: "arena" }
];



function obtenerCategorias() {
var categorias = [];

for (var i = 0; i < imagenes.length; i++) {
if (!categorias.includes(imagenes[i].categoria)) {
categorias.push(imagenes[i].categoria);
}
}

return categorias;
}



function filtrarImagenes(categoria) {
var resultado = [];

for (var i = 0; i < imagenes.length; i++) {
if (imagenes[i].categoria === categoria) {
resultado.push(imagenes[i]);
}
}

return resultado;
}

function mostrarGaleria(lista) {


var principal = lista[0];

document.getElementById("img-principal").src = principal.url;
document.getElementById("titulo").textContent = principal.titulo;


var contenedor = document.getElementById("relacionadas");
contenedor.innerHTML = "";


for (var i = 1; i < lista.length; i++) {

var img = document.createElement("img");
img.src = lista[i].url;


img.addEventListener("click", function () {


document.getElementById("img-principal").src = this.src;
});

contenedor.appendChild(img);
}
}



function crearBotones() {

var categorias = obtenerCategorias();
var contenedor = document.getElementById("categorias");

for (var i = 0; i < categorias.length; i++) {

var boton = document.createElement("button");
boton.textContent = categorias[i];


boton.addEventListener("click", function () {

var categoria = this.textContent;
var filtradas = filtrarImagenes(categoria);

mostrarGaleria(filtradas);
});

contenedor.appendChild(boton);
}
}



crearBotones();

});