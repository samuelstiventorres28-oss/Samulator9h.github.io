function formatearPrecio(valor) {
    return new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        minimumFractionDigits: 0
    }).format(valor);
}

async function cargarCarrito() {
    try {
        const respuesta = await fetch('/api/carrito');
        const datos = await respuesta.json();
        pintarCarrito(datos);
    } catch (error) {
        document.getElementById('lista-carrito').innerHTML =
            '<p class="carrito-vacio">No se pudo conectar con el servidor.</p>';
        console.error('Error al cargar el carrito:', error);
    }
}

function pintarCarrito(datos) {
    const contenedor = document.getElementById('lista-carrito');
    const totalEl = document.getElementById('totalCarrito');

    if (!datos.items || datos.items.length === 0) {
        contenedor.innerHTML = '<p class="carrito-vacio">Tu carrito est\u00e1 vac\u00edo. <a href="Explorar.html" class="btn-accion">Explorar c\u00e1maras</a></p>';
        totalEl.textContent = 'Total: $0';
        return;
    }

    let filas = `
        <table class="tabla-carrito">
            <thead>
                <tr>
                    <th>Producto</th>
                    <th>Precio unitario</th>
                    <th>Cantidad</th>
                    <th>Subtotal</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
    `;

    datos.items.forEach(item => {
        filas += `
            <tr>
                <td>
                    <div class="fila-producto">
                        <img src="${item.imagen}" width="60" onerror="this.src='imagen.jpg.jpg'">
                        <strong>${item.descripcion}</strong>
                    </div>
                </td>
                <td>${formatearPrecio(item.precio)}</td>
                <td>${item.cantidad}</td>
                <td>${formatearPrecio(item.subtotal)}</td>
                <td><button class="btn-quitar" onclick="eliminarDelCarrito(${item.id_producto})">Eliminar</button></td>
            </tr>
        `;
    });

    filas += '</tbody></table>';
    contenedor.innerHTML = filas;
    totalEl.textContent = 'Total: ' + formatearPrecio(datos.total);
}

async function eliminarDelCarrito(idProducto) {
    try {
        const respuesta = await fetch('/api/carrito/' + idProducto, { method: 'DELETE' });
        const datos = await respuesta.json();
        if (datos.ok) cargarCarrito();
    } catch (error) {
        alert('No se pudo eliminar el producto.');
    }
}

async function vaciarCarrito() {
    if (!confirm('\u00bfSeguro que deseas vaciar el carrito?')) return;
    try {
        const respuesta = await fetch('/api/carrito/vaciar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });
        const datos = await respuesta.json();
        if (datos.ok) cargarCarrito();
    } catch (error) {
        alert('No se pudo vaciar el carrito.');
    }
}

document.getElementById('btnVaciar').addEventListener('click', vaciarCarrito);
cargarCarrito();