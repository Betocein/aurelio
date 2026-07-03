import { productos } from '../data/productos';

/**
 * SIMULADOR DE API
 * 
 * Todas las funciones son asincronas y devuelven Promesas
 * para simular llamadas a un servidor real.
 * 
 * setTimeout simula latencia de red (800ms-1500ms).
 * El 5% de las veces fallan aleatoriamente para simular errores reales.
 */

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function shouldFail() {
  return Math.random() < 0.05;
}

/* ──────────────────────────────────────────
 *  1. fetchProducts(filters)
 *  Propósito: Obtener lista de productos con filtros.
 *  Uso:       ProductsPage – reemplaza el filtrado local.
 *  Retorno:   Promise => { ok, data: productos[], total }
 * ────────────────────────────────────────── */
export async function fetchProducts({ categoria = 'todas', subcategoria = 'todas', busqueda = '' } = {}) {
  await delay(800);

  if (shouldFail()) {
    throw new Error('Error de conexion al obtener productos.');
  }

  let resultado = [...productos];

  if (busqueda.trim()) {
    const q = busqueda.toLowerCase();
    resultado = resultado.filter(
      (p) =>
        p.nombre.toLowerCase().includes(q) ||
        p.descripcion.toLowerCase().includes(q) ||
        p.laboratorio.toLowerCase().includes(q)
    );
  }

  if (categoria !== 'todas') {
    resultado = resultado.filter((p) => p.categoria === categoria);
  }

  if (subcategoria !== 'todas') {
    resultado = resultado.filter((p) => p.subcategoria === subcategoria);
  }

  return { ok: true, data: resultado, total: resultado.length };
}

/* ──────────────────────────────────────────
 *  2. fetchProductById(id)
 *  Propósito: Obtener un solo producto por ID.
 *  Uso:       Detalle de producto (futuro).
 *  Retorno:   Promise => { ok, data: producto }
 * ────────────────────────────────────────── */
export async function fetchProductById(id) {
  await delay(500);

  if (shouldFail()) {
    throw new Error('Error al obtener el producto.');
  }

  const producto = productos.find((p) => p.id === id);
  if (!producto) {
    throw new Error('Producto no encontrado.');
  }

  return { ok: true, data: producto };
}

/* ──────────────────────────────────────────
 *  3. loginUser(credentials)
 *  Propósito: Iniciar sesion (simula auth API).
 *  Uso:       LoginPage.
 *  Retorno:   Promise => { ok, data: { user } } | lanza error
 * ────────────────────────────────────────── */
export async function loginUser({ email, password }) {
  await delay(1200);

  if (shouldFail()) {
    throw new Error('El servicio de autenticacion no esta disponible. Intenta mas tarde.');
  }

  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    throw new Error('Correo o contrasena incorrectos.');
  }

  const { password: _, ...safeUser } = user;
  return { ok: true, data: { user: safeUser } };
}

/* ──────────────────────────────────────────
 *  4. registerUser(userData)
 *  Propósito: Registrar un nuevo usuario (simula registro API).
 *  Uso:       SignupPage.
 *  Retorno:   Promise => { ok, data: { user } } | lanza error
 * ────────────────────────────────────────── */
export async function registerUser({ nombre, email, telefono, password }) {
  await delay(1500);

  if (shouldFail()) {
    throw new Error('El servicio de registro no esta disponible. Intenta mas tarde.');
  }

  if (password.length < 6) {
    throw new Error('La contrasena debe tener al menos 6 caracteres.');
  }

  const users = getUsers();
  if (users.find((u) => u.email === email)) {
    throw new Error('Ya existe una cuenta con este correo.');
  }

  const newUser = { id: Date.now(), nombre, email, telefono, password };
  users.push(newUser);
  localStorage.setItem('farmacia_users', JSON.stringify(users));

  const { password: _, ...safeUser } = newUser;
  return { ok: true, data: { user: safeUser } };
}

/* ──────────────────────────────────────────
 *  5. checkStock(productId)
 *  Propósito: Verificar disponibilidad de un producto.
 *  Uso:       ProductCard – muestra si hay stock.
 *  Retorno:   Promise => { ok, data: { disponible, cantidad } }
 * ────────────────────────────────────────── */
export async function checkStock(productId) {
  await delay(400);

  const existe = productos.find((p) => p.id === productId);
  if (!existe) {
    throw new Error('Producto no encontrado en el inventario.');
  }

  // Simula stock aleatorio entre 0 y 50
  const cantidad = Math.floor(Math.random() * 51);
  return {
    ok: true,
    data: { id: productId, disponible: cantidad > 0, cantidad },
  };
}

/* ──────────────────────────────────────────
 *  6. submitOrder(orderData)
 *  Propósito: Enviar un pedido (simula checkout API).
 *  Uso:       CartPage – al confirmar la compra.
 *  Retorno:   Promise => { ok, data: { orderId, fecha } }
 * ────────────────────────────────────────── */
export async function submitOrder({ items, total, metodoPago, direccion }) {
  await delay(2000);

  if (shouldFail()) {
    throw new Error('Error al procesar el pedido. Intenta de nuevo.');
  }

  if (!items || items.length === 0) {
    throw new Error('El carrito esta vacio.');
  }

  if (!metodoPago) {
    throw new Error('Selecciona un metodo de pago.');
  }

  if (!direccion?.calle || !direccion?.ciudad) {
    throw new Error('Completa los datos de envio.');
  }

  // Simula la creacion del pedido en el servidor
  const orderId = Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();
  const fecha = new Date().toLocaleDateString('es-MX', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    ok: true,
    data: { orderId, fecha, total, itemsCount: items.length },
  };
}

/* ──────────────────────────────────────────
 *  Funcion helper: obtener usuarios de localStorage
 * ────────────────────────────────────────── */
function getUsers() {
  try {
    return JSON.parse(localStorage.getItem('farmacia_users') || '[]');
  } catch {
    return [];
  }
}
