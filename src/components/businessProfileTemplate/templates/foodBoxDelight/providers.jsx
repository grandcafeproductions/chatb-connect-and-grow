"use client";

import { CartProvider } from "./context/CartContext";
import { LocationProvider } from "./context/LocationContext";

export default function Providers({ children, pageDetails }) {
  return (
    <LocationProvider>
      <CartProvider pageDetails={pageDetails}>{children}</CartProvider>
    </LocationProvider>
  );
}
