# Manipulación del DOM y Local Storage

## Descripción

Aplicación sencilla para gestionar notas utilizando JavaScript, la API del DOM y Local Storage.

## Funcionalidades

- Agregar notas.
- Eliminar notas.
- Validación de campos vacíos.
- Persistencia de datos con Local Storage.
- Renderizado dinámico usando el DOM.

## Tecnologías

- HTML5
- JavaScript

## Métodos del DOM utilizados

- getElementById()
- querySelector()
- createElement()
- appendChild()
- removeChild()
- textContent

## Local Storage

Las notas se almacenan mediante:

```javascript
localStorage.setItem("notas", JSON.stringify(notas));
```