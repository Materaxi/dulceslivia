import { useState, useMemo, useEffect } from "react";
import productsData from "../data/products.json";
import { CONFIG } from "../config";

const ALL = "Todos";

/**
 * useProducts — filtrado, búsqueda y paginación del catálogo
 */
export function useProducts() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(ALL);
  const [page, setPage] = useState(1);

  // Categorías disponibles derivadas del JSON
  const categories = useMemo(
    () => [ALL, ...Array.from(new Set(productsData.map((p) => p.category)))],
    []
  );

  // Filtrado reactivo
  const filtered = useMemo(() => {
    let list = productsData;
    if (category !== ALL) list = list.filter((p) => p.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [search, category]);

  // Reset página al cambiar filtros
  useEffect(() => setPage(1), [search, category]);

  const totalPages = Math.ceil(filtered.length / CONFIG.itemsPerPage);
  const paginated = filtered.slice(
    (page - 1) * CONFIG.itemsPerPage,
    page * CONFIG.itemsPerPage
  );

  const clearFilters = () => {
    setSearch("");
    setCategory(ALL);
  };

  return {
    search,
    setSearch,
    category,
    setCategory,
    categories,
    filtered,
    paginated,
    page,
    setPage,
    totalPages,
    clearFilters,
  };
}
