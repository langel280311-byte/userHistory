// URL DEL SERVIDOR JSON
const apiUrl = "http://localhost:3000/productos";

// ELEMENTOS DEL DOM
const formulario = document.getElementById("formulario");
const nombreInput = document.getElementById("nombre");
const precioInput = document.getElementById("precio");
const listaProductos = document.getElementById("listaProductos");
const botonSincronizar = document.getElementById("sincronizar");

// ARRAY GLOBAL
let productos = [];

// CARGAR DATOS DESDE LOCAL STORAGE
const datosGuardados = localStorage.getItem("productos");

if (datosGuardados) {
  productos = JSON.parse(datosGuardados);
  renderizarProductos();
}

// GUARDAR EN LOCAL STORAGE
function guardarLocalStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

// RENDERIZAR PRODUCTOS
function renderizarProductos() {

  listaProductos.innerHTML = "";

  productos.forEach((producto) => {

    const li = document.createElement("li");

    li.textContent = `${producto.nombre} - $${producto.precio}`;

    // BOTON ELIMINAR
    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", () => {
      eliminarProducto(producto.id);
    });

    // BOTON EDITAR
    const botonEditar = document.createElement("button");
    botonEditar.textContent = "Editar";

    botonEditar.addEventListener("click", () => {
      editarProducto(producto.id);
    });

    li.appendChild(botonEditar);
    li.appendChild(botonEliminar);

    listaProductos.appendChild(li);

  });

}

// AGREGAR PRODUCTO
formulario.addEventListener("submit", async (e) => {

  e.preventDefault();

  const nombre = nombreInput.value.trim();
  const precio = precioInput.value.trim();

  // VALIDACIONES
  if (nombre === "" || precio === "") {
    console.log("Todos los campos son obligatorios");
    return;
  }

  if (precio <= 0) {
    console.log("El precio debe ser mayor a 0");
    return;
  }

  const nuevoProducto = {
    id: Date.now(),
    nombre,
    precio
  };

  productos.push(nuevoProducto);

  guardarLocalStorage();

  renderizarProductos();

  await crearProductoAPI(nuevoProducto);

  console.log("Producto agregado correctamente");

  formulario.reset();

});

// ELIMINAR PRODUCTO
async function eliminarProducto(id) {

  productos = productos.filter(producto => producto.id !== id);

  guardarLocalStorage();

  renderizarProductos();

  await eliminarProductoAPI(id);

  console.log("Producto eliminado");

}

// EDITAR PRODUCTO
async function editarProducto(id) {

  const producto = productos.find(producto => producto.id === id);

  const nuevoNombre = prompt("Nuevo nombre", producto.nombre);
  const nuevoPrecio = prompt("Nuevo precio", producto.precio);

  if (!nuevoNombre || !nuevoPrecio) {
    console.log("Datos inválidos");
    return;
  }

  producto.nombre = nuevoNombre;
  producto.precio = nuevoPrecio;

  guardarLocalStorage();

  renderizarProductos();

  await actualizarProductoAPI(producto);

  console.log("Producto actualizado");

}

// GET
async function obtenerProductosAPI() {

  try {

    const respuesta = await fetch(apiUrl);

    const datos = await respuesta.json();

    console.log("GET:", datos);

  } catch (error) {

    console.log("Error GET:", error);

  }

}

// POST
async function crearProductoAPI(producto) {

  try {

    const respuesta = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(producto)
    });

    const datos = await respuesta.json();

    console.log("POST:", datos);

  } catch (error) {

    console.log("Error POST:", error);

  }

}

// PUT
async function actualizarProductoAPI(producto) {

  try {

    const respuesta = await fetch(`${apiUrl}/${producto.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(producto)
    });

    const datos = await respuesta.json();

    console.log("PUT:", datos);

  } catch (error) {

    console.log("Error PUT:", error);

  }

}

// DELETE
async function eliminarProductoAPI(id) {

  try {

    await fetch(`${apiUrl}/${id}`, {
      method: "DELETE"
    });

    console.log("DELETE correcto");

  } catch (error) {

    console.log("Error DELETE:", error);

  }

}

// BOTON SINCRONIZAR
botonSincronizar.addEventListener("click", () => {
  obtenerProductosAPI();
});