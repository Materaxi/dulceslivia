import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Shop from "./components/Shop";
import CartDrawer from "./components/CartDrawer";
import Footer from "./components/Footer";
import { useCart } from "./hooks/useCart";

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);

  const {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    sendWhatsApp,
  } = useCart();

  return (
    <>
      <Navbar cartCount={cartCount} onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero />
        <Shop cart={cart} onAddToCart={addToCart} />
      </main>

      <Footer />

      {cartOpen && (
        <CartDrawer
          cart={cart}
          cartCount={cartCount}
          cartTotal={cartTotal}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onClear={clearCart}
          onWhatsApp={sendWhatsApp}
          onClose={() => setCartOpen(false)}
        />
      )}
    </>
  );
}
