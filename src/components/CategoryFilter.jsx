import styles from "./CategoryFilter.module.css";

export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className={styles.wrap} role="group" aria-label="Filtrar por categoría">
      {categories.map((cat) => (
        <button
          key={cat}
          className={`${styles.pill} ${active === cat ? styles.active : ""}`}
          onClick={() => onSelect(cat)}
          aria-pressed={active === cat}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
