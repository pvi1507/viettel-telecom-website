import { Outlet } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { useEffect, useState } from "react";
export default function Layout() {
  const [cartCount, setCartCount] = useState(0);
  useEffect(() => {
    const update = () => {
      try {
        setCartCount(
          JSON.parse(localStorage.getItem("viettel_cart") || "[]").reduce(
            (s, i) => s + i.quantity,
            0,
          ),
        );
      } catch {
        setCartCount(0);
      }
    };
    update();
    window.addEventListener("storage", update);
    window.addEventListener("cart-updated", update);
    return () => {
      window.removeEventListener("storage", update);
      window.removeEventListener("cart-updated", update);
    };
  }, []);
  return (
    <>
      <Header cartCount={cartCount} />
      <main className="min-h-[60vh]">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
