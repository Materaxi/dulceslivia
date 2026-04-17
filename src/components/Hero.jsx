import logo from "../assets/logo.jpeg";
import { CONFIG } from "../config";
import styles from "./Hero.module.css";

const SPRINKLES = ["🍫", "🍬", "🧁", "🍪", "🎂", "🍮", "🍫", "🍬", "🧁", "🍪"];

export default function Hero() {
  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className={styles.hero}>
      {/* Elementos flotantes decorativos */}
      <div className={styles.sprinkles} aria-hidden="true">
        {SPRINKLES.map((emoji, i) => (
          <span key={i} className={styles.sprinkle} style={{ "--i": i }}>
            {emoji}
          </span>
        ))}
      </div>

      <div className={styles.inner}>
        {/* Logo central */}
        <div className={styles.logoRing}>
          <img src={logo} alt={`Logo ${CONFIG.businessName}`} />
        </div>

        <h1 className={styles.title}>
          Dulces <em>Livia</em>
        </h1>
        <p className={styles.subtitle}>✨ Repostería Artesanal con Amor ✨</p>
        <p className={styles.desc}>
          Chocolates, tortas, cupcakes y postres hechos a mano con los mejores
          ingredientes. Cada dulce es una pequeña obra de arte 🎨
        </p>

        <div className={styles.pills}>
          <span>🍫 Chocolates Artesanales</span>
          <span>🎂 Tortas Personalizadas</span>
          <span>🚚 Delivery Disponible</span>
        </div>

        <button className={styles.cta} onClick={scrollToShop}>
          Ver Productos 🛍️
        </button>
      </div>

      {/* Ola de transición */}
      <div className={styles.wave}>
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path d="M0,35 C360,70 1080,0 1440,35 L1440,70 L0,70 Z" fill="#FDF5EC" />
        </svg>
      </div>
    </section>
  );
}
