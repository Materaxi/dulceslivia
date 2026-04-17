import { CONFIG } from "../config";
import logo from "../assets/logo.jpeg";
import styles from "./Navbar.module.css";

export default function Navbar({ cartCount, onCartOpen }) {
  return (
    <nav className={styles.navbar}>
      <div className={styles.brand}>
        <div className={styles.logoWrap}>
          <img src={logo} alt={`Logo ${CONFIG.businessName}`} />
        </div>
        <div>
          <div className={styles.brandName}>{CONFIG.businessName}</div>
          <div className={styles.brandSub}>{CONFIG.tagline}</div>
        </div>
      </div>

      <button className={styles.cartBtn} onClick={onCartOpen} aria-label="Abrir carrito">
        <span>🛒</span>
        <span className={styles.cartLabel}>Mi Carrito</span>
        {cartCount > 0 && (
          <span className={styles.badge} key={cartCount}>
            {cartCount}
          </span>
        )}
      </button>
    </nav>
  );
}
