# Tienda Online - Galería de Productos

Este proyecto es una aplicación web responsive de una tienda online con galería de productos, sistema de categorías, carrito de compras, simulación de pago y un diseño moderno y atractivo.

## Características

- **Galería de productos** con imágenes y detalles
- **Filtrado por categorías** para facilitar la navegación
- **Buscador de productos** por nombre, descripción o categoría
- **Carrito de compras** con cálculo automático por cantidad
- **Simulación de proceso de pago**
- **Diseño responsive** adaptado a diferentes dispositivos
- **Navbar y footer** con diseño moderno
- **Botón flotante** para contacto
- **Consumo de API** para obtener datos de productos

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript (ES6+)
- Bootstrap 5
- Font Awesome
- API de FakeStore para datos de productos

## Estructura del proyecto

```
├── index.html          # Archivo principal HTML
├── css/
│   └── styles.css      # Estilos CSS personalizados
├── js/
│   └── app.js          # Lógica JavaScript de la aplicación
└── README.md           # Documentación del proyecto
```

## Cómo usar

1. Clona o descarga este repositorio
2. Abre el archivo `index.html` en tu navegador web
3. También puedes utilizar un servidor local como Live Server de VS Code

## API utilizada

Este proyecto utiliza la API gratuita de [FakeStore API](https://fakestoreapi.com/) para obtener datos de productos. La API proporciona información como título, descripción, precio, imagen y categoría de cada producto.

## Funcionalidades principales

### Galería de productos

La galería muestra los productos obtenidos de la API con su imagen, título, descripción, precio y calificación. Los productos se pueden filtrar por categoría o buscar por texto.

### Carrito de compras

Permite añadir productos, modificar cantidades y eliminar productos. El carrito calcula automáticamente el subtotal por producto y el total de la compra.

### Proceso de pago

Simula un proceso de pago con formulario para datos personales y de tarjeta. Al confirmar el pago, se muestra una confirmación con un número de orden aleatorio.

### Diseño responsive

La aplicación está diseñada para adaptarse a diferentes tamaños de pantalla, desde dispositivos móviles hasta pantallas de escritorio.

## Personalización

Puedes personalizar este proyecto modificando los siguientes archivos:

- `styles.css`: Para cambiar colores, fuentes, espaciados, etc.
- `app.js`: Para modificar la lógica de la aplicación o añadir nuevas funcionalidades
- `index.html`: Para cambiar la estructura de la página o añadir nuevas secciones

## Licencia

Este proyecto está disponible como código abierto bajo los términos de la licencia MIT.