# Proyecto CRUD con JavaScript

## Descripción

Aplicación web desarrollada con JavaScript Vanilla que permite:

- Agregar productos
- Editar productos
- Eliminar productos
- Guardar información en Local Storage
- Consumir una API con Fetch API
- Realizar operaciones CRUD

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript ES6+
- JSON Server

---

## Instalación

### 1. Instalar JSON Server

```bash
npm install -g json-server
```

### 2. Ejecutar el servidor

```bash
json-server --watch db.json
```

Servidor:

```bash
http://localhost:3000/productos
```

### 3. Abrir el proyecto

Abrir `index.html` en el navegador.

---

## Funcionalidades

### CRUD

- GET
- POST
- PUT
- DELETE

### Local Storage

Los productos quedan guardados aunque se recargue la página.

### Validaciones

- Campos vacíos
- Precio menor o igual a 0

---

## Evidencias solicitadas

Tomar capturas de:

- DOM antes y después
- Consola del navegador
- Local Storage
- Respuestas del servidor