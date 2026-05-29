// Selección de elementos

const input = document.getElementById("inputNota");
const boton = document.getElementById("btnAgregar");
const lista = document.querySelector("#listaNotas");

// Verificación en consola

console.log(input);
console.log(boton);
console.log(lista);

// Arreglo de notas

let notas = [];

// Guardar en Local Storage

function guardarNotas() {
    localStorage.setItem("notas", JSON.stringify(notas));
    console.log("Notas guardadas:", notas);
}

// Crear nota en el DOM

function crearNota(texto) {
    const li = document.createElement("li");

    const textoNota = document.createElement("span");
    textoNota.textContent = texto;

    const botonEliminar = document.createElement("button");
    botonEliminar.textContent = "Eliminar";

    botonEliminar.addEventListener("click", () => {
        lista.removeChild(li);

        notas = notas.filter(nota => nota !== texto);

        guardarNotas();

        console.log("Nota eliminada:", texto);
    });

    li.appendChild(textoNota);
    li.appendChild(botonEliminar);

    lista.appendChild(li);
}

// Agregar nota

boton.addEventListener("click", () => {
    const texto = input.value.trim();

    if (texto === "") {
        alert("Por favor ingresa una nota");
        return;
    }

    notas.push(texto);

    crearNota(texto);

    guardarNotas();

    console.log("Nota agregada:", texto);

    input.value = "";
    input.focus();
});

// Cargar notas guardadas

const notasGuardadas = localStorage.getItem("notas");

if (notasGuardadas) {
    notas = JSON.parse(notasGuardadas);

    notas.forEach(nota => {
        crearNota(nota);
    });

    console.log(`${notas.length} notas cargadas`);
}