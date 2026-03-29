"use client";

import { CartProvider } from "./context/CartContext";
import { LocationProvider } from "./context/LocationContext";

export default function Providers({ children }) {
  return (
    <LocationProvider>
      <CartProvider>{children}</CartProvider>
    </LocationProvider>
  );
}
