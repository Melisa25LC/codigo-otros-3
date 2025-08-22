// Tenemos un li de productos

const productos = [
  {nombre: "Zapato negro", tipo: "zapato", color: "negro", img: "./taco-negro.jpg"},
  {nombre: "Zapato azul", tipo: "zapato", color: "azul", img: "./taco-azul.jpg"},
  {nombre: "Bota negra", tipo: "bota", color: "negro", img: "./bota-negra.jpg"},
  {nombre: "Bota azul", tipo: "bota", color: "azul", img: "./bota-azul.jpg"},
  {nombre: "Zapato rojo", tipo: "zapato", color: "rojo", img: "./zapato-rojo.jpg"}
]

const lista = document.getElementById("lista-de-productos")
const input = document.querySelector('input');

function displayProductos(productosArray) {
  while (lista.firstChild) {
    lista.removeChild(lista.firstChild);
  }

  for (let i = 0; i < productosArray.length; i++) {
    var d = document.createElement("div")
    d.classList.add("producto")

    var ti = document.createElement("p")
    ti.classList.add("titulo")
    ti.textContent = productosArray[i].nombre
    
    var imagen = document.createElement("img");
    imagen.setAttribute('src', productosArray[i].img);

    d.appendChild(ti)
    d.appendChild(imagen)

    lista.appendChild(d)
  }
}

displayProductos(productos)

const botonDeFiltro = document.querySelector("button");

botonDeFiltro.onclick = function() {
  const texto = input.value.toLowerCase();
  console.log(texto);
  const productosFiltrados = filtrado(productos, texto);
  displayProductos(productosFiltrados);
}

const filtrado = (productos = [], texto) => {
  return productos.filter(item => item.tipo.includes(texto) || item.color.includes(texto));
}  