const productos = [
  {
    id: 1,
    nombre: "Laptop",
    precio: 2500000,
    categoria: "Tecnología"
  },
  {
    id: 2,
    nombre: "Mouse",
    precio: 80000,
    categoria: "Accesorios"
  },
  {
    id: 3,
    nombre: "Teclado",
    precio: 150000,
    categoria: "Accesorios"
  }
];

console.log("===== LISTA DE PRODUCTOS =====");
console.log(productos);

console.log("\n===== VALIDACIÓN DE PRODUCTOS =====");

productos.forEach((producto) => {
  if (
    producto.id &&
    typeof producto.nombre === "string" &&
    producto.nombre.trim() !== "" &&
    typeof producto.precio === "number" &&
    producto.precio > 0
  ) {
    console.log(`Producto válido: ${producto.nombre}`);
  } else {
    console.log(`Producto inválido:`, producto);
  }
});

console.log("\n===== SET DE NÚMEROS =====");

const numeros = [1, 2, 3, 4, 4, 5, 5, 6, 7, 7];

const numerosUnicos = new Set(numeros);

console.log("Set inicial:");
console.log(numerosUnicos);

numerosUnicos.add(10);

console.log("Después de agregar 10:");
console.log(numerosUnicos);

console.log("¿Existe el número 5?");
console.log(numerosUnicos.has(5));

numerosUnicos.delete(2);

console.log("Después de eliminar el número 2:");
console.log(numerosUnicos);

console.log("\nRecorrido del Set:");

for (const numero of numerosUnicos) {
  console.log(numero);
}

console.log("\n===== MAP DE CATEGORÍAS =====");

const categoriasProductos = new Map();

productos.forEach((producto) => {
  categoriasProductos.set(producto.categoria, producto.nombre);
});

console.log(categoriasProductos);

console.log("\n===== FOR...IN SOBRE UN OBJETO =====");

const productoEjemplo = productos[0];

for (const propiedad in productoEjemplo) {
  console.log(`${propiedad}: ${productoEjemplo[propiedad]}`);
}

console.log("\n===== OBJECT.KEYS() =====");

Object.keys(productoEjemplo).forEach((clave) => {
  console.log(clave);
});

console.log("\n===== OBJECT.VALUES() =====");

Object.values(productoEjemplo).forEach((valor) => {
  console.log(valor);
});

console.log("\n===== OBJECT.ENTRIES() =====");

Object.entries(productoEjemplo).forEach(([clave, valor]) => {
  console.log(`${clave}: ${valor}`);
});

console.log("\n===== RECORRIDO DEL MAP =====");

categoriasProductos.forEach((nombreProducto, categoria) => {
  console.log(`Categoría: ${categoria} -> Producto: ${nombreProducto}`);
});

console.log("\n===== RESUMEN FINAL =====");

console.log("1. Lista completa de productos:");
console.log(productos);

console.log("\n2. Lista de números únicos (Set):");
console.log([...numerosUnicos]);

console.log("\n3. Categorías y productos (Map):");
categoriasProductos.forEach((nombreProducto, categoria) => {
  console.log(`${categoria}: ${nombreProducto}`);
});