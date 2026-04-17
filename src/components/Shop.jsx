import { useState, useCallback } from "react";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import Pagination from "./Pagination";
import { useProducts } from "../hooks/useProducts";
import styles from "./Shop.module.css";

export default function Shop({ cart, onAddToCart }) {
  const {
    search, setSearch,
    category, setCategory,
    categories,
    filtered,
    paginated,
    page, setPage,
    totalPages,
    clearFilters,
  } = useProducts();

  const [recentlyAdded, setRecentlyAdded] = useState(null);

  const handleAdd = useCallback(
    (product) => {
      onAddToCart(product);
      setRecentlyAdded(product.id);
      setTimeout(() => setRecentlyAdded(null), 600);
    },
    [onAddToCart]
  );

  const getCartQty = (id) => cart.find((i) => i.id === id)?.qty ?? 0;

  return (
    <section className={styles.shop} id="shop">
      {/* Encabezado */}
      <div className={styles.head}>
        <h2 className={styles.title}>
          Nuestros <em>Productos</em>
        </h2>
        <div className={styles.titleBar} />
        <p className={styles.subtitle}>
          Selecciona tus favoritos y los enviamos con todo el amor 💕
        </p>
      </div>

      {/* Filtros */}
      <div className={styles.filters}>
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter
          categories={categories}
          active={category}
          onSelect={setCategory}
        />
      </div>

      {/* Info resultados */}
      <p className={styles.resultsInfo}>
        {filtered.length} producto{filtered.length !== 1 ? "s" : ""}
        {search && (
          <span>
            {" "}para "<strong>{search}</strong>"
          </span>
        )}
      </p>

      {/* Grid o estado vacío */}
      {paginated.length === 0 ? (
        <div className={styles.empty}>
          <span>🔍</span>
          <p>No encontramos productos con esa búsqueda.</p>
          <button onClick={clearFilters}>Ver todos los productos</button>
        </div>
      ) : (
        <div className={styles.grid}>
          {paginated.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cartQty={getCartQty(product.id)}
              onAdd={handleAdd}
              highlight={recentlyAdded === product.id}
            />
          ))}
        </div>
      )}

      {/* Paginación */}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}
