import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { submitOrder } from '../services/api';
import './Pages.css';

export default function CartPage() {
  const { items, totalPrecio, metodoPago, calle, numero, colonia, ciudad, cp, indicaciones, dispatch, totalItems } = useCart();
  const { user, agregarPedido } = useAuth();
  const [pedidoExitoso, setPedidoExitoso] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  const handlePagar = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setCargando(true);
    setError('');

    try {
      const orderPayload = {
        items: [...items],
        total: totalPrecio,
        metodoPago,
        direccion: { calle, numero, colonia, ciudad, cp, indicaciones },
      };

      const result = await submitOrder(orderPayload);

      const pedido = { ...orderPayload, id: result.data.orderId, fecha: result.data.fecha };
      if (user) agregarPedido(pedido);

      setOrderData(result.data);
      setPedidoExitoso(true);
      dispatch({ type: 'VACIAR' });
      dispatch({ type: 'LIMPIAR_CHECKOUT' });
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  if (pedidoExitoso) {
    return (
      <div className="page cart-page">
        <div className="page-hero">
          <h1>Pedido Confirmado</h1>
          <p>Gracias por tu compra. Te enviaremos un correo con los detalles.</p>
          {orderData && (
            <div className="order-confirm-details">
              <p><strong>Folio:</strong> {orderData.orderId}</p>
              <p><strong>Fecha:</strong> {orderData.fecha}</p>
              <p><strong>Total:</strong> ${orderData.total.toFixed(2)}</p>
            </div>
          )}
          <a href="/productos" className="cta-btn" style={{ display: 'inline-block', marginTop: 16 }}>
            Seguir Comprando
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="page cart-page">
      <div className="page-hero">
        <h1>Carrito de Compras</h1>
        <p>{totalItems} producto(s) en tu carrito</p>
      </div>

      {items.length === 0 ? (
        <div className="cart-empty">
          <div className="cart-empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.5">
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6" />
            </svg>
          </div>
          <h3>Tu carrito esta vacio</h3>
          <p>Agrega productos desde nuestra tienda.</p>
          <a href="/productos" className="cta-btn" style={{ display: 'inline-block', marginTop: 12 }}>
            Ver Productos
          </a>
        </div>
      ) : (
        <form className="checkout-form" onSubmit={handlePagar}>
          {error && <div className="auth-error">{error}</div>}

          <div className="checkout-columns">
            <div className="checkout-left">
              <h2>Productos</h2>
              <div className="cart-items">
                {items.map((item) => (
                  <div key={item.id} className="cart-item">
                    <div className="cart-item-img">
                      <img src={item.imagen} alt={item.nombre} />
                    </div>
                    <div className="cart-item-info">
                      <h4>{item.nombre}</h4>
                      <span className="cart-item-laboratorio">{item.laboratorio}</span>
                      {item.requiereReceta && <span className="product-receta">Requiere receta</span>}
                    </div>
                    <div className="cart-item-cantidad">
                      <button type="button" onClick={() => dispatch({ type: 'ACTUALIZAR_CANTIDAD', id: item.id, cantidad: item.cantidad - 1 })} disabled={item.cantidad <= 1 || cargando}>-</button>
                      <span>{item.cantidad}</span>
                      <button type="button" onClick={() => dispatch({ type: 'ACTUALIZAR_CANTIDAD', id: item.id, cantidad: item.cantidad + 1 })} disabled={cargando}>+</button>
                    </div>
                    <div className="cart-item-precio">
                      <span>${(item.precio * item.cantidad).toFixed(2)}</span>
                    </div>
                    <button type="button" className="cart-item-remove" onClick={() => dispatch({ type: 'QUITAR', id: item.id })} disabled={cargando}>X</button>
                  </div>
                ))}
              </div>
              <div className="cart-total">
                <span>Total</span>
                <strong>${totalPrecio.toFixed(2)}</strong>
              </div>
            </div>

            <div className="checkout-right">
              <h2>Datos de Entrega</h2>

              <div className="form-group">
                <label>Metodo de Pago</label>
                <select
                  value={metodoPago}
                  onChange={(e) => dispatch({ type: 'SET_PAGO', metodo: e.target.value })}
                  required
                  disabled={cargando}
                >
                  <option value="">Seleccionar metodo de pago</option>
                  <option value="efectivo">Efectivo</option>
                  <option value="tarjeta">Tarjeta de Debito/Credito</option>
                  <option value="transferencia">Transferencia Bancaria</option>
                  <option value="oxxo">Pago en OXXO</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Calle</label>
                  <input type="text" value={calle} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle: e.target.value, numero, colonia, ciudad, cp, indicaciones } })} required disabled={cargando} />
                </div>
                <div className="form-group form-group-sm">
                  <label>No.</label>
                  <input type="text" value={numero} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle, numero: e.target.value, colonia, ciudad, cp, indicaciones } })} required disabled={cargando} />
                </div>
              </div>

              <div className="form-group">
                <label>Colonia</label>
                <input type="text" value={colonia} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle, numero, colonia: e.target.value, ciudad, cp, indicaciones } })} required disabled={cargando} />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Ciudad</label>
                  <input type="text" value={ciudad} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle, numero, colonia, ciudad: e.target.value, cp, indicaciones } })} required disabled={cargando} />
                </div>
                <div className="form-group form-group-sm">
                  <label>C.P.</label>
                  <input type="text" value={cp} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle, numero, colonia, ciudad, cp: e.target.value, indicaciones } })} required disabled={cargando} />
                </div>
              </div>

              <div className="form-group">
                <label>Indicaciones para llegar</label>
                <textarea rows="3" value={indicaciones} onChange={(e) => dispatch({ type: 'SET_DIRECCION', direccion: { calle, numero, colonia, ciudad, cp, indicaciones: e.target.value } })} placeholder="Color de la casa, puntos de referencia, etc." disabled={cargando} />
              </div>

              {!user && (
                <p className="checkout-login-msg">
                  Ya tienes cuenta? <a href="/login">Inicia sesion</a> para guardar tu pedido.
                </p>
              )}

              <button type="submit" className="btn-submit btn-pagar" disabled={cargando}>
                {cargando ? 'Procesando pedido...' : `Confirmar Pedido — $${totalPrecio.toFixed(2)}`}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
