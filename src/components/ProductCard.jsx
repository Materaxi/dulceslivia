import { BADGE_STYLES } from "../config";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, cartQty, onAdd, highlight }) {
  const badgeStyle = BADGE_STYLES[product.badge] ?? {};

  return (
    <article className={`${styles.card} ${highlight ? styles.pop : ""}`}>
      {product.badge && (
        <div
          className={styles.badge}
          style={{ background: badgeStyle.bg, color: badgeStyle.color }}
        >
          {product.badge}
        </div>
      )}

      <div className={styles.img}>
        <span>{product.emoji}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.category}>{product.category}</div>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.desc}>{product.description}</p>

        <div className={styles.footer}>
          <span className={styles.price}>Bs. {product.price.toFixed(2)}</span>
          <button
            className={`${styles.addBtn} ${cartQty > 0 ? styles.inCart : ""}`}
            onClick={() => onAdd(product)}
            aria-label={`Agregar ${product.name} al carrito`}
          >
            {cartQty > 0 ? `✓ ${cartQty}` : "+ Agregar"}
          </button>
        </div>
      </div>
    </article>
  );
}
