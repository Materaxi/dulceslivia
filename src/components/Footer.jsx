import logo from "../assets/logo.jpeg";
import { CONFIG } from "../config";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.logoWrap}>
        <img src={logo} alt={`Logo ${CONFIG.businessName}`} />
      </div>
      <p className={styles.name}>{CONFIG.businessName}</p>
      <p className={styles.sub}>{CONFIG.tagline} · Hecho con 💕</p>
      <p className={styles.phone}>📱 {CONFIG.phoneDisplay}</p>
      <p className={styles.copy}>
        © {new Date().getFullYear()} {CONFIG.businessName} — Todos los derechos reservados
      </p>
    </footer>
  );
}
