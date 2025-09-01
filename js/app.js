// Variables globales
let productos = [];
let categorias = [];
let carrito = [];

// Elementos del DOM
const productosContainer = document.getElementById('productos-container');
const loading = document.getElementById('loading');
const categoriasDropdown = document.getElementById('categorias-dropdown');
const categoryButtons = document.getElementById('category-buttons');
const buscarInput = document.getElementById('buscar-input');
const buscarBtn = document.getElementById('buscar-btn');
const carritoBtn = document.getElementById('carrito-btn');
const carritoContador = document.getElementById('carrito-contador');
const carritoProductos = document.getElementById('carrito-productos');
const carritoTotal = document.getElementById('carrito-total');
const carritoVacio = document.getElementById('carrito-vacio');
const carritoItems = document.getElementById('carrito-items');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const procederPagoBtn = document.getElementById('proceder-pago');
const resumenCompra = document.getElementById('resumen-compra');
const pagoTotal = document.getElementById('pago-total');
const confirmarPagoBtn = document.getElementById('confirmar-pago');
const numeroOrden = document.getElementById('numero-orden');
const contactoBtn = document.getElementById('contacto-btn');
const enviarContactoBtn = document.getElementById('enviar-contacto');

// Modales
const carritoModal = new bootstrap.Modal(document.getElementById('carritoModal'));
const pagoModal = new bootstrap.Modal(document.getElementById('pagoModal'));
const confirmacionModal = new bootstrap.Modal(document.getElementById('confirmacionModal'));
const contactoModal = new bootstrap.Modal(document.getElementById('contactoModal'));

// Función para cargar los productos desde la API
async function cargarProductos() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        productos = await response.json();
        
        // Extraer categorías únicas
        categorias = [...new Set(productos.map(producto => producto.category))];
        
        // Mostrar productos y categorías
        mostrarProductos(productos);
        mostrarCategorias();
        
        loading.style.display = 'none';
    } catch (error) {
        console.error('Error al cargar los productos:', error);
        productosContainer.innerHTML = `
            <div class="col-12 text-center">
                <p class="text-danger">Error al cargar los productos. Por favor, intenta de nuevo más tarde.</p>
            </div>
        `;
        loading.style.display = 'none';
    }
}

// Función para mostrar los productos
function mostrarProductos(productosAMostrar) {
    productosContainer.innerHTML = '';
    
    if (productosAMostrar.length === 0) {
        productosContainer.innerHTML = `
            <div class="col-12 text-center">
                <p>No se encontraron productos que coincidan con tu búsqueda.</p>
            </div>
        `;
        return;
    }
    
    productosAMostrar.forEach(producto => {
        const productoElement = document.createElement('div');
        productoElement.className = 'col-sm-6 col-md-4 col-lg-3 mb-4 fade-in';
        
        // Limitar la descripción a 100 caracteres
        const descripcionCorta = producto.description.length > 100 
            ? producto.description.substring(0, 100) + '...' 
            : producto.description;
        
        // Generar estrellas basadas en la calificación
        const rating = producto.rating ? producto.rating.rate : 0;
        const estrellas = generarEstrellas(rating);
        
        productoElement.innerHTML = `
            <div class="card product-card">
                <img src="${producto.image}" class="card-img-top" alt="${producto.title}">
                <div class="card-body">
                    <h5 class="card-title">${producto.title}</h5>
                    <p class="card-text">${descripcionCorta}</p>
                    <div class="price mb-2">$${producto.price.toFixed(2)}</div>
                    <div class="rating">${estrellas}</div>
                    <button class="btn btn-primary btn-add-cart" data-id="${producto.id}">
                        <i class="fas fa-shopping-cart me-2"></i>Añadir al Carrito
                    </button>
                </div>
            </div>
        `;
        
        productosContainer.appendChild(productoElement);
    });
    
    // Agregar event listeners a los botones de añadir al carrito
    document.querySelectorAll('.btn-add-cart').forEach(button => {
        button.addEventListener('click', agregarAlCarrito);
    });
}

// Función para generar estrellas basadas en la calificación
function generarEstrellas(rating) {
    const estrellaLlena = '<i class="fas fa-star"></i>';
    const estrellaMedia = '<i class="fas fa-star-half-alt"></i>';
    const estrellaVacia = '<i class="far fa-star"></i>';
    
    const estrellas = [];
    const ratingEntero = Math.floor(rating);
    const tieneMedia = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= ratingEntero) {
            estrellas.push(estrellaLlena);
        } else if (i === ratingEntero + 1 && tieneMedia) {
            estrellas.push(estrellaMedia);
        } else {
            estrellas.push(estrellaVacia);
        }
    }
    
    return estrellas.join('');
}

// Función para mostrar las categorías
function mostrarCategorias() {
    // Agregar botón para mostrar todos los productos
    categoryButtons.innerHTML = `
        <button class="btn btn-outline-primary category-btn active" data-categoria="todos">Todos</button>
    `;
    
    // Agregar botones para cada categoría
    categorias.forEach(categoria => {
        const categoriaFormateada = formatearCategoria(categoria);
        
        // Agregar al dropdown del navbar
        const dropdownItem = document.createElement('li');
        dropdownItem.innerHTML = `<a class="dropdown-item" href="#" data-categoria="${categoria}">${categoriaFormateada}</a>`;
        categoriasDropdown.appendChild(dropdownItem);
        
        // Agregar a los botones de filtro
        const categoryBtn = document.createElement('button');
        categoryBtn.className = 'btn btn-outline-primary category-btn';
        categoryBtn.setAttribute('data-categoria', categoria);
        categoryBtn.textContent = categoriaFormateada;
        categoryButtons.appendChild(categoryBtn);
    });
    
    // Event listeners para los botones de categoría
    document.querySelectorAll('.category-btn').forEach(button => {
        button.addEventListener('click', filtrarPorCategoria);
    });
    
    // Event listeners para los items del dropdown
    document.querySelectorAll('#categorias-dropdown .dropdown-item').forEach(item => {
        item.addEventListener('click', filtrarPorCategoria);
    });
}

// Función para formatear el nombre de la categoría
function formatearCategoria(categoria) {
    return categoria
        .split(' ')
        .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
        .join(' ');
}

// Función para filtrar productos por categoría
function filtrarPorCategoria(event) {
    event.preventDefault();
    
    const categoriaSeleccionada = event.target.getAttribute('data-categoria');
    
    // Actualizar estado activo de los botones
    document.querySelectorAll('.category-btn').forEach(button => {
        if (button.getAttribute('data-categoria') === categoriaSeleccionada) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    
    // Filtrar productos
    if (categoriaSeleccionada === 'todos') {
        mostrarProductos(productos);
    } else {
        const productosFiltrados = productos.filter(producto => producto.category === categoriaSeleccionada);
        mostrarProductos(productosFiltrados);
    }
}

// Función para buscar productos
function buscarProductos() {
    const terminoBusqueda = buscarInput.value.trim().toLowerCase();
    
    if (terminoBusqueda === '') {
        mostrarProductos(productos);
        return;
    }
    
    const productosFiltrados = productos.filter(producto => 
        producto.title.toLowerCase().includes(terminoBusqueda) || 
        producto.description.toLowerCase().includes(terminoBusqueda) ||
        producto.category.toLowerCase().includes(terminoBusqueda)
    );
    
    mostrarProductos(productosFiltrados);
}

// Función para agregar un producto al carrito
function agregarAlCarrito(event) {
    const productoId = parseInt(event.target.getAttribute('data-id'));
    const producto = productos.find(p => p.id === productoId);
    
    if (!producto) return;
    
    // Verificar si el producto ya está en el carrito
    const itemExistente = carrito.find(item => item.id === productoId);
    
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({
            id: producto.id,
            title: producto.title,
            price: producto.price,
            image: producto.image,
            cantidad: 1
        });
    }
    
    // Actualizar el carrito
    actualizarCarrito();
    
    // Mostrar notificación
    mostrarNotificacion('Producto añadido al carrito');
}

// Función para actualizar el carrito
function actualizarCarrito() {
    // Guardar carrito en localStorage
    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    // Actualizar contador
    const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
    carritoContador.textContent = totalItems;
    
    // Actualizar vista del carrito
    if (carrito.length === 0) {
        carritoVacio.classList.remove('d-none');
        carritoItems.classList.add('d-none');
        procederPagoBtn.disabled = true;
    } else {
        carritoVacio.classList.add('d-none');
        carritoItems.classList.remove('d-none');
        procederPagoBtn.disabled = false;
        
        // Actualizar productos en el carrito
        carritoProductos.innerHTML = '';
        
        carrito.forEach(item => {
            const subtotal = item.price * item.cantidad;
            
            const itemElement = document.createElement('tr');
            itemElement.innerHTML = `
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${item.image}" alt="${item.title}" style="width: 50px; height: 50px; object-fit: contain;" class="me-2">
                        <span>${item.title}</span>
                    </div>
                </td>
                <td>$${item.price.toFixed(2)}</td>
                <td>
                    <div class="quantity-control">
                        <button class="decrease-qty" data-id="${item.id}">-</button>
                        <input type="text" value="${item.cantidad}" readonly>
                        <button class="increase-qty" data-id="${item.id}">+</button>
                    </div>
                </td>
                <td>$${subtotal.toFixed(2)}</td>
                <td>
                    <button class="btn btn-sm btn-danger remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            
            carritoProductos.appendChild(itemElement);
        });
        
        // Calcular total
        const total = carrito.reduce((sum, item) => sum + (item.price * item.cantidad), 0);
        carritoTotal.textContent = `$${total.toFixed(2)}`;
        
        // Agregar event listeners a los botones de cantidad
        document.querySelectorAll('.decrease-qty').forEach(button => {
            button.addEventListener('click', disminuirCantidad);
        });
        
        document.querySelectorAll('.increase-qty').forEach(button => {
            button.addEventListener('click', aumentarCantidad);
        });
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', eliminarItem);
        });
    }
}

// Función para disminuir la cantidad de un producto
function disminuirCantidad(event) {
    const productoId = parseInt(event.target.getAttribute('data-id'));
    const itemIndex = carrito.findIndex(item => item.id === productoId);
    
    if (itemIndex !== -1) {
        if (carrito[itemIndex].cantidad > 1) {
            carrito[itemIndex].cantidad--;
        } else {
            carrito.splice(itemIndex, 1);
        }
        
        actualizarCarrito();
    }
}

// Función para aumentar la cantidad de un producto
function aumentarCantidad(event) {
    const productoId = parseInt(event.target.getAttribute('data-id'));
    const itemIndex = carrito.findIndex(item => item.id === productoId);
    
    if (itemIndex !== -1) {
        carrito[itemIndex].cantidad++;
        actualizarCarrito();
    }
}

// Función para eliminar un producto del carrito
function eliminarItem(event) {
    const productoId = parseInt(event.target.closest('.remove-item').getAttribute('data-id'));
    const itemIndex = carrito.findIndex(item => item.id === productoId);
    
    if (itemIndex !== -1) {
        carrito.splice(itemIndex, 1);
        actualizarCarrito();
    }
}

// Función para vaciar el carrito
function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
    mostrarNotificacion('Carrito vaciado');
}

// Función para proceder al pago
function procederPago() {
    // Cerrar modal del carrito
    carritoModal.hide();
    
    // Mostrar resumen de compra
    resumenCompra.innerHTML = '';
    
    carrito.forEach(item => {
        const subtotal = item.price * item.cantidad;
        
        const itemElement = document.createElement('div');
        itemElement.className = 'mb-2';
        itemElement.innerHTML = `
            <div class="d-flex justify-content-between align-items-center">
                <div>
                    <span>${item.title}</span>
                    <small class="text-muted d-block">$${item.price.toFixed(2)} x ${item.cantidad}</small>
                </div>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
        `;
        
        resumenCompra.appendChild(itemElement);
    });
    
    // Calcular total
    const total = carrito.reduce((sum, item) => sum + (item.price * item.cantidad), 0);
    pagoTotal.textContent = `$${total.toFixed(2)}`;
    
    // Mostrar modal de pago
    pagoModal.show();
}

// Función para confirmar el pago
function confirmarPago() {
    // Validar formulario
    const pagoForm = document.getElementById('pago-form');
    
    if (!pagoForm.checkValidity()) {
        pagoForm.reportValidity();
        return;
    }
    
    // Cerrar modal de pago
    pagoModal.hide();
    
    // Generar número de orden aleatorio
    const ordenId = Math.floor(100000 + Math.random() * 900000);
    numeroOrden.textContent = ordenId;
    
    // Mostrar modal de confirmación
    confirmacionModal.show();
    
    // Vaciar carrito
    carrito = [];
    actualizarCarrito();
    
    // Resetear formulario de pago
    pagoForm.reset();
}

// Función para mostrar notificación
function mostrarNotificacion(mensaje) {
    const notificacion = document.createElement('div');
    notificacion.className = 'toast align-items-center text-white bg-primary border-0';
    notificacion.setAttribute('role', 'alert');
    notificacion.setAttribute('aria-live', 'assertive');
    notificacion.setAttribute('aria-atomic', 'true');
    
    notificacion.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                ${mensaje}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
        </div>
    `;
    
    const toastContainer = document.createElement('div');
    toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
    toastContainer.appendChild(notificacion);
    
    document.body.appendChild(toastContainer);
    
    const toast = new bootstrap.Toast(notificacion, { delay: 3000 });
    toast.show();
    
    // Eliminar la notificación después de ocultarse
    notificacion.addEventListener('hidden.bs.toast', () => {
        document.body.removeChild(toastContainer);
    });
}

// Función para enviar mensaje de contacto
function enviarContacto() {
    // Validar formulario
    const contactoForm = document.getElementById('contacto-form');
    
    if (!contactoForm.checkValidity()) {
        contactoForm.reportValidity();
        return;
    }
    
    // Cerrar modal de contacto
    contactoModal.hide();
    
    // Mostrar notificación
    mostrarNotificacion('Mensaje enviado correctamente');
    
    // Resetear formulario
    contactoForm.reset();
}

// Event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Cargar productos
    cargarProductos();
    
    // Cargar carrito desde localStorage
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
        actualizarCarrito();
    }
    
    // Event listeners
    buscarBtn.addEventListener('click', buscarProductos);
    buscarInput.addEventListener('keyup', (event) => {
        if (event.key === 'Enter') {
            buscarProductos();
        }
    });
    
    carritoBtn.addEventListener('click', () => carritoModal.show());
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    procederPagoBtn.addEventListener('click', procederPago);
    confirmarPagoBtn.addEventListener('click', confirmarPago);
    contactoBtn.addEventListener('click', () => contactoModal.show());
    enviarContactoBtn.addEventListener('click', enviarContacto);
});