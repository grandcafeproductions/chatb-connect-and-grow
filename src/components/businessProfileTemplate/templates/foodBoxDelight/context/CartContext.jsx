import React, {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  CartProvider as DefaultCartProvider,
  useCart as useDefaultCart,
} from "@/components/businessProfileTemplate/context/v1CartContext";

const FoodBoxCartUiContext = createContext(null);

const getFoodBoxItemId = (item) => item?.id || item?._id;

const getFoodBoxItemPrice = (item) => {
  if (!item) return 0;

  if (item?.selectedVariant) {
    return (
      item?.selectedVariant?.salePrice ||
      item?.selectedVariant?.basePrice ||
      0
    );
  }

  if (item?.selectedPackage) {
    const basePrice = item?.selectedPackage?.price || 0;
    const discountPercentage =
      item?.selectedPackage?.discountPercentage || 0;
    return basePrice * (1 - discountPercentage / 100);
  }

  return item?.pricing?.salePrice || item?.pricing?.basePrice || item?.price || 0;
};

const FoodBoxCartUiProvider = ({ children }) => {
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);

  const value = useMemo(
    () => ({
      isCartOpen,
      setCartOpen,
      isCheckoutOpen,
      setCheckoutOpen,
    }),
    [isCartOpen, isCheckoutOpen],
  );

  return (
    <FoodBoxCartUiContext.Provider value={value}>
      {children}
    </FoodBoxCartUiContext.Provider>
  );
};

export const CartProvider = ({ children, pageDetails }) => {
  return (
    <DefaultCartProvider pageDetails={pageDetails}>
      <FoodBoxCartUiProvider>{children}</FoodBoxCartUiProvider>
    </DefaultCartProvider>
  );
};

export const useCart = () => {
  const defaultCart = useDefaultCart();
  const cartUi = useContext(FoodBoxCartUiContext);

  if (!cartUi) {
    throw new Error("useCart must be used within CartProvider");
  }

  const items = defaultCart?.cart || [];

  const addItem = async (item) => {
    await defaultCart?.addToCart({
      item,
      quantity: 1,
      catalogueType: item?.type === "service" ? "service" : "product",
    });
  };

  const removeItem = async (id) => {
    const index = items.findIndex((item) => getFoodBoxItemId(item) === id);
    if (index >= 0) {
      await defaultCart?.removeFromCart(index);
    }
  };

  const updateQuantity = async (id, qty) => {
    const index = items.findIndex((item) => getFoodBoxItemId(item) === id);
    if (index < 0) return;

    if (qty <= 0) {
      await defaultCart?.removeFromCart(index);
      return;
    }

    await defaultCart?.updateCartItem(index, "quantity", qty);
  };

  const clearCart = async () => {
    for (let index = items.length - 1; index >= 0; index -= 1) {
      // default context remove works by index, so reverse order is safest
      // while the array is shrinking.
      // eslint-disable-next-line no-await-in-loop
      await defaultCart?.removeFromCart(index);
    }
  };

  const totalItems = items.reduce((sum, item) => sum + (item?.quantity || 0), 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + getFoodBoxItemPrice(item) * (item?.quantity || 0),
    0,
  );

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    isCartOpen: cartUi.isCartOpen,
    setCartOpen: cartUi.setCartOpen,
    isCheckoutOpen: cartUi.isCheckoutOpen,
    setCheckoutOpen: cartUi.setCheckoutOpen,
    customerAuthData: defaultCart?.customerAuthData,
    cartCount: defaultCart?.cartCount,
    shippingZones: defaultCart?.shippingZones,
    setShippingZones: defaultCart?.setShippingZones,
  };
};
