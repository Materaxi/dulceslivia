import styles from "./CartDrawer.module.css";

export default function CartDrawer({
  cart,
  cartCount,
  cartTotal,
  onUpdateQty,
  onRemove,
  onClear,
  onWhatsApp,
  onClose,
}) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <aside
        className={styles.drawer}
        onClick={(e) => e.stopPropagation()}
        aria-label="Carrito de compras"
        role="dialog"
        aria-modal="true"
      >
        {/* Cabecera */}
        <div className={styles.head}>
          <h2>🛒 Mi Carrito</h2>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Cerrar carrito">
            ✕
          </button>
        </div>

        {cart.length === 0 ? (
          /* Estado vacío */
          <div className={styles.empty}>
            <span>🍫</span>
            <p>Tu carrito está vacío</p>
            <small>¡Agrega tus dulces favoritos!</small>
            <button onClick={onClose}>Ver Productos</button>
          </div>
        ) : (
          <>
            {/* Lista de ítems */}
            <ul className={styles.list}>
              {cart.map((item) => (
                <li key={item.id} className={styles.item}>
                  <span className={styles.itemEmoji}>{item.emoji}</span>

                  <div className={styles.itemInfo}>
                    <div className={styles.itemName}>{item.name}</div>
                    <div className={styles.itemPrice}>Bs. {item.price.toFixed(2)} c/u</div>
                  </div>

                  <div className={styles.itemCtrl}>
                    <button onClick={() => onUpdateQty(item.id, -1)} aria-label="Reducir cantidad">−</button>
                    <span>{item.qty}</span>
                    <button onClick={() => onUpdateQty(item.id, 1)} aria-label="Aumentar cantidad">+</button>
                  </div>

                  <div className={styles.itemTotal}>
                    Bs. {(item.price * item.qty).toFixed(2)}
                  </div>

                  <button
                    className={styles.removeBtn}
                    onClick={() => onRemove(item.id)}
                    aria-label={`Eliminar ${item.name}`}
                  >
                    🗑
                  </button>
                </li>
              ))}
            </ul>

            {/* Pie con total y acciones */}
            <div className={styles.footer}>
              <div className={styles.total}>
                <span>Total ({cartCount} ítem{cartCount !== 1 ? "s" : ""})</span>
                <strong>Bs. {cartTotal.toFixed(2)}</strong>
              </div>

              <button className={styles.waBtn} onClick={onWhatsApp}>
                <span>💬</span> Pedir por WhatsApp
              </button>

              <button className={styles.clearBtn} onClick={onClear}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
