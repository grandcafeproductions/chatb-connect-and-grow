import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
const CartContext = createContext(null);

const CART_STORAGE_KEY = "foodBoxCart";

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};

const getItemId = (item) => item?.cartItemId || item?.id || item?._id;

const normalizeCartItem = (item, quantity = 1, accountTypeId = "") => {
  const id = item?.id || item?._id;
  const image = item?.image || item?.images?.[0] || "";
  const basePrice =
    item?.price ||
    item?.pricing?.salePrice ||
    item?.pricing?.basePrice ||
    item?.variants?.[0]?.salePrice ||
    item?.variants?.[0]?.basePrice ||
    0;

  return {
    ...item,
    id,
    _id: item?._id || id,
    cartItemId: id,
    image,
    price: basePrice,
    quantity,
    accountTypeId: item?.accountTypeId || accountTypeId || "",
  };
};

export const CartProvider = ({ children, pageDetails }) => {
  const [items, setItems] = useState([]);
  const [isCartOpen, setCartOpen] = useState(false);
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const accountTypeId = pageDetails?.accountTypeId || "";

  useEffect(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      const nextItems = Array.isArray(storedCart)
        ? storedCart.filter(
            (item) => !accountTypeId || item?.accountTypeId === accountTypeId,
          )
        : [];
      setItems(nextItems);
    } catch (error) {
      console.error("Error restoring FoodBox cart:", error);
      setItems([]);
    }
  }, [accountTypeId]);

  useEffect(() => {
    try {
      const storedCart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
      const otherAccountItems = Array.isArray(storedCart)
        ? storedCart.filter(
            (item) => accountTypeId && item?.accountTypeId !== accountTypeId,
          )
        : [];
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify([...otherAccountItems, ...items]),
      );
    } catch (error) {
      console.error("Error saving FoodBox cart:", error);
    }
  }, [accountTypeId, items]);

  const addItem = useCallback((item) => {
    const normalizedItem = normalizeCartItem(item, 1, accountTypeId);

    setItems((prev) => {
      const itemId = getItemId(normalizedItem);
      const existing = prev.find((entry) => getItemId(entry) === itemId);

      if (existing) {
        return prev.map((entry) =>
          getItemId(entry) === itemId
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry,
        );
      }

      return [...prev, normalizedItem];
    });
  }, [accountTypeId]);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => getItemId(item) !== id));
  }, []);

  const updateQuantity = useCallback((id, qty) => {
    if (qty <= 0) {
      setItems((prev) => prev.filter((item) => getItemId(item) !== id));
    } else {
      setItems((prev) =>
        prev.map((item) =>
          getItemId(item) === id ? { ...item, quantity: qty } : item,
        ),
      );
    }
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items],
  );
  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setCartOpen,
        isCheckoutOpen,
        setCheckoutOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
