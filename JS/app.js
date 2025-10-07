// Datos de productos
const productos = [
  { id: 1, nombre: "Pulsera María Antonia", precio: 2500, img: "https://via.placeholder.com/200x150?text=Pulsera" },
  { id: 2, nombre: "Aros María Lefou",      precio: 1800, img: "https://via.placeholder.com/200x150?text=Aros" },
  { id: 3, nombre: "Collar Perlas",         precio: 3200, img: "https://via.placeholder.com/200x150?text=Collar" },
  { id: 4, nombre: "Anillo Minimal",        precio: 1500, img: "https://via.placeholder.com/200x150?text=Anillo" }
];

let carrito = JSON.parse(localStorage.getItem('carritoMalaka')) || [];

// Referencias DOM
const contenedorProductos = document.getElementById('productos');
const listaCarrito = document.getElementById('listaCarrito');
const totalCarrito = document.getElementById('totalCarrito');
const cantCarrito = document.getElementById('cantCarrito');
const verCarritoBtn = document.getElementById('verCarrito');
const carritoSection = document.getElementById('carritoSection');
const vaciarCarritoBtn = document.getElementById('vaciarCarrito');

// Render de productos
function mostrarProductos() {
  contenedorProductos.innerHTML = '';
  productos.forEach(p => {
    const card = document.createElement('div');
    card.classList.add('producto');
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nombre}">
      <h3>${p.nombre}</h3>
      <p>$${p.precio}</p>
      <button data-id="${p.id}">Agregar</button>
    `;
    contenedorProductos.appendChild(card);
  });
}
mostrarProductos();

// Agregar al carrito
contenedorProductos.addEventListener('click', e => {
  if (e.target.tagName === 'BUTTON') {
    const id = Number(e.target.dataset.id);
    const producto = productos.find(pr => pr.id === id);
    carrito.push(producto);
    guardarCarrito();
    renderCarrito();
  }
});

// Mostrar/ocultar carrito
verCarritoBtn.addEventListener('click', () => {
  carritoSection.classList.toggle('oculto');
});

// Vaciar carrito
vaciarCarritoBtn.addEventListener('click', () => {
  carrito = [];
  guardarCarrito();
  renderCarrito();
});

// Guardar en localStorage
function guardarCarrito() {
  localStorage.setItem('carritoMalaka', JSON.stringify(carrito));
}

// Renderizar carrito
function renderCarrito() {
  listaCarrito.innerHTML = '';
  let total = 0;
  carrito.forEach((p, index) => {
    total += p.precio;
    const li = document.createElement('li');
    li.textContent = `${p.nombre} - $${p.precio}`;
    // Botón para quitar
    const btn = document.createElement('button');
    btn.textContent = '✖';
    btn.style.marginLeft = '8px';
    btn.onclick = () => {
      carrito.splice(index, 1);
      guardarCarrito();
      renderCarrito();
    };
    li.appendChild(btn);
    listaCarrito.appendChild(li);
  });
  totalCarrito.textContent = total;
  cantCarrito.textContent = carrito.length;
}

renderCarrito();
