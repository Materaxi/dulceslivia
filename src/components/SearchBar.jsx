import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrap}>
      <span className={styles.icon} aria-hidden="true">🔍</span>
      <input
        className={styles.input}
        type="search"
        placeholder="Buscar chocolates, tortas, postres..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar productos"
      />
      {value && (
        <button
          className={styles.clear}
          onClick={() => onChange("")}
          aria-label="Limpiar búsqueda"
        >
          ✕
        </button>
      )}
    </div>
  );
}
