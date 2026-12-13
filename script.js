// ACTIVIDAD 03: Galería de Productos Interactiva
// 1. Arreglo de objetos: cada producto tiene nombre, precio y categoria.
const productos = [
    { nombre: "Teclado mecánico", precio: 49.90, categoria: "Accesorios", icono: "teclado" },
    { nombre: "Mouse inalámbrico", precio: 19.90, categoria: "Accesorios", icono: "mouse" },
    { nombre: "Audífonos Bluetooth", precio: 39.90, categoria: "Audio", icono: "audifonos" },
    { nombre: "Altavoz portátil", precio: 34.90, categoria: "Audio", icono: "altavoz" },
    { nombre: "Monitor Full HD 24″", precio: 129.90, categoria: "Computación", icono: "monitor" },
    { nombre: "Laptop de 15 pulgadas", precio: 599.00, categoria: "Computación", icono: "laptop" },
    { nombre: "Webcam HD", precio: 29.90, categoria: "Accesorios", icono: "webcam" },
    { nombre: "Micrófono USB", precio: 59.90, categoria: "Audio", icono: "microfono" },
    { nombre: "SSD externo 500 GB", precio: 69.90, categoria: "Computación", icono: "ssd" }
];

// 2. Variables que almacenan el estado actual de los filtros.
let categoriaActiva = "Todas";
let precioMaximo = null;
let busqueda = "";
let orden = "original";

// Obtenemos los elementos del DOM que se actualizarán con JavaScript.
const galeria = document.getElementById("productos");
const botonesCategorias = document.getElementById("categorias");
const contador = document.getElementById("contador");
const mensajeVacio = document.getElementById("vacio");
const campoPrecio = document.getElementById("precio-max");
const campoBusqueda = document.getElementById("busqueda");
const campoOrden = document.getElementById("orden");
const formatoPrecio = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Ilustraciones SVG propias: no necesitamos descargar imágenes externas.
const iconos = {
    teclado: '<rect x="12" y="37" width="96" height="48" rx="8" fill="currentColor" fill-opacity=".12"/><rect x="12" y="37" width="96" height="48" rx="8"/>' + [0,1,2].map(f => [0,1,2,3,4,5,6,7].map(c => `<rect x="${20+c*10}" y="${45+f*10}" width="6" height="6" rx="1"/>`).join("")).join("") + '<path d="M40 77h40"/>',
    mouse: '<rect x="38" y="15" width="44" height="90" rx="22" fill="currentColor" fill-opacity=".12"/><rect x="38" y="15" width="44" height="90" rx="22"/><path d="M60 15v31M38 46h44"/><rect x="57" y="25" width="6" height="14" rx="3" fill="currentColor"/>',
    audifonos: '<path d="M23 65V53a37 37 0 0 1 74 0v12" stroke-width="8"/><rect x="16" y="56" width="25" height="43" rx="10" fill="currentColor" fill-opacity=".18"/><rect x="79" y="56" width="25" height="43" rx="10" fill="currentColor" fill-opacity=".18"/><path d="M97 93q0 13-25 13"/>',
    altavoz: '<rect x="32" y="15" width="56" height="90" rx="12" fill="currentColor" fill-opacity=".12"/><circle cx="60" cy="70" r="19"/><circle cx="60" cy="70" r="9"/><circle cx="60" cy="35" r="8"/><path d="M49 98h22"/>',
    monitor: '<rect x="10" y="22" width="100" height="64" rx="5" fill="currentColor" fill-opacity=".12"/><rect x="17" y="29" width="86" height="49" rx="2"/><path d="M60 86v15M39 103h42M30 68l23-21 12 10 17-18"/>',
    laptop: '<rect x="22" y="20" width="76" height="62" rx="5" fill="currentColor" fill-opacity=".12"/><rect x="29" y="27" width="62" height="47" rx="2"/><path d="M22 82 8 97h104L98 82M8 97q2 7 12 7h80q10 0 12-7M49 90h22"/>',
    webcam: '<rect x="18" y="35" width="84" height="48" rx="14" fill="currentColor" fill-opacity=".12"/><circle cx="60" cy="59" r="15"/><circle cx="60" cy="59" r="7"/><path d="M50 83v12h20V83M35 98h50M29 49h8"/>',
    microfono: '<rect x="43" y="12" width="34" height="62" rx="17" fill="currentColor" fill-opacity=".12"/><path d="M43 32h34M43 42h34M43 52h34M32 53v9a28 28 0 0 0 56 0v-9M60 90v15M43 106h34"/>',
    ssd: '<rect x="31" y="13" width="58" height="94" rx="11" fill="currentColor" fill-opacity=".12"/><rect x="38" y="20" width="44" height="80" rx="7"/><path d="M46 31h28M46 39h28M46 47h28M46 55h28M46 63h28M46 71h28"/><circle cx="60" cy="91" r="2" fill="currentColor"/>'
};
const colores = { Accesorios: ["#e6eaf5", "#394c77"], Audio: ["#f4e2d0", "#9c542f"], Computación: ["#dcece8", "#386b64"] };
// Descripciones de ejemplo para enriquecer la presentación de cada tarjeta.
const detalles = { teclado: "Escritura y control", mouse: "Libertad de movimiento", audifonos: "Audio sin cables", altavoz: "Sonido donde quieras", monitor: "Más espacio para crear", laptop: "Productividad portátil", webcam: "Conexiones más claras", microfono: "Tu voz en primer plano", ssd: "Archivos siempre contigo" };

// 3. map() convierte cada objeto en una tarjeta HTML. join() une las tarjetas.
function mostrarProductos(lista) {
    galeria.innerHTML = lista.map((producto) => {
        const [fondo, tinta] = colores[producto.categoria];
        const numero = String(productos.indexOf(producto) + 1).padStart(2, "0");
        return `
            <article class="product">
                <div class="product-art" style="--art-bg:${fondo};--art-ink:${tinta}">
                    <span class="num">TC / ${numero}</span><span class="art-mark" aria-hidden="true">✳</span>
                    <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconos[producto.icono]}</svg>
                </div>
                <div class="product-info">
                    <p class="product-category">${producto.categoria}</p>
                    <h3>${producto.nombre}</h3>
                    <p class="product-detail">${detalles[producto.icono]}</p>
                    <div class="product-bottom"><p class="product-price">${formatoPrecio.format(producto.precio)}</p><small>USD / unidad</small></div>
                </div>
            </article>`;
    }).join("");
    // Manipulación del DOM: actualizamos el contador y el estado vacío.
    contador.textContent = `${lista.length} de ${productos.length} productos`;
    mensajeVacio.hidden = lista.length !== 0;
}

// 4. filter() devuelve solo los productos que cumplen cada condición.
function aplicarFiltros() {
    let resultado = productos.filter((producto) => {
        return categoriaActiva === "Todas" || producto.categoria === categoriaActiva;
    });
    if (precioMaximo !== null) {
        resultado = resultado.filter((producto) => producto.precio <= precioMaximo);
    }
    if (busqueda !== "") {
        resultado = resultado.filter((producto) => producto.nombre.toLowerCase().includes(busqueda));
    }
    // Ordenamos una lista nueva, sin modificar el arreglo original.
    if (orden === "asc") resultado.sort((a, b) => a.precio - b.precio);
    else if (orden === "desc") resultado.sort((a, b) => b.precio - a.precio);
    mostrarProductos(resultado);
}

// Generamos los botones de categoría a partir del arreglo de productos.
function mostrarCategorias() {
    const categorias = ["Todas", ...new Set(productos.map(p => p.categoria))];
    botonesCategorias.innerHTML = categorias.map(categoria => {
        const cantidad = productos.filter(p => categoria === "Todas" || p.categoria === categoria).length;
        const activa = categoria === categoriaActiva;
        return `<button type="button" class="category ${activa ? "active" : ""}" data-categoria="${categoria}" aria-pressed="${activa}">${categoria}<small>${cantidad}</small></button>`;
    }).join("");
}

// 5. Eventos: reaccionamos a los clics y entradas del usuario.
botonesCategorias.addEventListener("click", (evento) => {
    const boton = evento.target.closest("button[data-categoria]");
    if (!boton) return;
    categoriaActiva = boton.dataset.categoria;
    // Actualizamos el estado de los botones sin perder el foco del teclado.
    botonesCategorias.querySelectorAll("button").forEach(elemento => {
        const activa = elemento.dataset.categoria === categoriaActiva;
        elemento.classList.toggle("active", activa);
        elemento.setAttribute("aria-pressed", String(activa));
    });
    aplicarFiltros();
});

document.getElementById("form-precio").addEventListener("submit", (evento) => {
    evento.preventDefault(); // Evita recargar la página al enviar el formulario.
    const valor = campoPrecio.value.trim();
    if (valor === "") {
        precioMaximo = null;
    } else {
        const numero = Number(valor);
        if (!Number.isFinite(numero) || numero < 0) return;
        precioMaximo = numero;
    }
    document.getElementById("precio-activo").textContent = precioMaximo === null
        ? "Sin límite de precio" : `Hasta ${formatoPrecio.format(precioMaximo)}`;
    aplicarFiltros();
});

campoBusqueda.addEventListener("input", () => {
    busqueda = campoBusqueda.value.trim().toLowerCase();
    aplicarFiltros();
});
campoOrden.addEventListener("change", () => {
    orden = campoOrden.value;
    aplicarFiltros();
});

function limpiarFiltros() {
    categoriaActiva = "Todas";
    precioMaximo = null;
    busqueda = "";
    orden = "original";
    campoPrecio.value = "";
    campoBusqueda.value = "";
    campoOrden.value = "original";
    document.getElementById("precio-activo").textContent = "Sin límite de precio";
    mostrarCategorias();
    aplicarFiltros();
}
document.getElementById("limpiar").addEventListener("click", limpiarFiltros);
document.getElementById("limpiar-vacio").addEventListener("click", limpiarFiltros);

// Al cargar la página, mostramos todos los productos y categorías.
mostrarCategorias();
aplicarFiltros();
