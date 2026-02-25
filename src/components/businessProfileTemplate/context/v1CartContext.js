"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import useDebouncedCartUpdate from "@/hooks/chatWidget/cart/useDebouncedCartUpdate";
import { decryptData, encryptData } from "@/utils/cryptoJS/cryptoJs";
import {
  chatWidgetSideAddToCartApi,
  chatWidgetSideRemoveFromCartItemApi,
  getChatWidgetSideCartApi,
  websiteCartSaveMergedCartApi,
} from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { businessProfileWebsiteVerifySessionOnServer } from "@/api/businessProfileWebsite/chatWidget/chatWidgetApi";
import { setCustomerToken } from "@/utils/tokenKey";

const CartContext = createContext();

const STORAGE_LIMIT = 4.5 * 1024 * 1024; // 4.5MB
const MAX_CART_ITEMS = 100;

export function CartProvider({ children, pageDetails }) {
  const [cart, setCart] = useState([]);
  const [customerAuthData, setCustomerAuthData] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const { debouncedUpdateCartItem } = useDebouncedCartUpdate(cart, setCart);
  const [shippingZones, setShippingZones] = useState(null);

  // Filter cart items based on accountTypeId
  const filterCartByAccountType = (cartItems) => {
    if (!pageDetails?.accountTypeId || !Array.isArray(cartItems))
      return cartItems;
    return cartItems.filter(
      (item) => item?.accountTypeId === pageDetails.accountTypeId
    );
  };

  // Initialize cart from localStorage
  const initializeCartFromLocalStorage = () => {
    const raw = localStorage.getItem("webCart") || "[]";
    try {
      const parsed = JSON.parse(raw);
      const cartArray = Array.isArray(parsed) ? parsed : [];
      const filteredCart = filterCartByAccountType(cartArray);
      setCart(filteredCart);
      setCartCount(filteredCart.length);
    } catch (error) {
      console.error("Error parsing cart from localStorage:", error);
      localStorage.removeItem("webCart");
      setCart([]);
      setCartCount(0);
    }
  };

  const storeVerifiedSession = (values) => {
    const { expiration } = values;
    const sessionData = {
      ...values,
      expiresAt: new Date(Date.now() + expiration).toISOString(),
    };
    const encryptedData = encryptData(sessionData);
    localStorage.setItem("chatSession", JSON.stringify(encryptedData));
    document.cookie = `chatSession=${JSON.stringify(
      encryptedData
    )}; Secure; SameSite=Strict; max-age=${expiration / 1000}`;
  };

  // console.log("accountTypeId :", pageDetails?.accountTypeId);
  const checkSession = useCallback(async () => {
    try {
      const sessionEncrypted = localStorage.getItem("chatSession");
      if (!sessionEncrypted) {
        initializeCartFromLocalStorage();
        return;
      }

      const session = await decryptData(JSON.parse(sessionEncrypted));
      if (!session?.customerId) {
        initializeCartFromLocalStorage();
        return;
      }

      const expiresAt = new Date(session.expiresAt);
      const now = new Date();
      const bufferTime = 5 * 60 * 1000;
      const sessionDuration = 100 * 60 * 60 * 1000;

      const isValidTime =
        expiresAt > new Date(now.getTime() - bufferTime) &&
        now - new Date(session.expiresAt) < sessionDuration;

      if (!isValidTime) {
        initializeCartFromLocalStorage();
        return;
      }
      const response = await businessProfileWebsiteVerifySessionOnServer({
        customerId: session.customerId,
        phoneNumber: session.phoneNumber,
        countryCode: session.countryCode,
        userId: pageDetails?.userId,
        accountTypeId: pageDetails?.accountTypeId,
      });

      if (
        response?.message === "success" &&
        response?.customerData &&
        response?.token
      ) {
        if (typeof window !== "undefined" && response?.token) {
          setCustomerToken(response.token);
          const sessionData = {
            customerId: response?.customerData?._id,
            phoneNumber: response?.customerData?.contact,
            countryCode: response?.customerData?.countryCode,
            hostname: window.location.hostname,
            expiration: 240 * 60 * 60 * 1000,
            ...response?.customerData,
          };

          setCustomerAuthData(sessionData);
          storeVerifiedSession(sessionData);
        }
      } else {
        initializeCartFromLocalStorage();
      }
    } catch (error) {
      console.error("Session check error:", error);
      initializeCartFromLocalStorage();
    }
  }, [pageDetails?.accountTypeId, pageDetails?.userId]);

  // Session check logic
  useEffect(() => {
    checkSession();
  }, [checkSession]);

  useEffect(() => {
    const handleChatSessionChange = async (event) => {
      if (event.key === "chatSession") {
        const sessionEncrypted = localStorage.getItem("chatSession");
        if (!sessionEncrypted) {
          initializeCartFromLocalStorage();
          return;
        }

        const session = await decryptData(JSON.parse(sessionEncrypted));

        if (session?.customerId !== customerAuthData?.customerId) {
          // console.log("Session changed for same user: 1 called");
          // checkSession();
          return;
        }

        if (
          session?.customerId &&
          session?.accountTypeId !== customerAuthData?.accountTypeId
        ) {
          // console.log("Session changed for different user or account type");
          // checkSession(); // Re-run session check when chatSession changes
        }
      }
    };

    window.addEventListener("storage", handleChatSessionChange);
    return () => window.removeEventListener("storage", handleChatSessionChange);
  }, [
    checkSession,
    customerAuthData?.accountTypeId,
    pageDetails?.accountTypeId,
  ]);

  // Fetch cart data
  useEffect(() => {
    const getChatWidgetCustomerCartData = async () => {
      if (!customerAuthData?.customerId) {
        initializeCartFromLocalStorage();
        return;
      }
      try {
        const response = await getChatWidgetSideCartApi({
          customerId: customerAuthData?.customerId,
        });
        if (response.message === "success") {
          const filteredCart = filterCartByAccountType(response?.data || []);
          setCart(filteredCart);
          setCartCount(filteredCart.length);
        }
      } catch (error) {
        console.error("Error fetching cart from server:", error);
        initializeCartFromLocalStorage();
      }
    };

    getChatWidgetCustomerCartData();
  }, [customerAuthData?.customerId]);

  // Handle localStorage changes
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "webCart" && !customerAuthData?.customerId) {
        try {
          const updatedCart = JSON.parse(event.newValue || "[]");
          if (Array.isArray(updatedCart)) {
            const filteredCart = filterCartByAccountType(updatedCart);
            setCart(filteredCart);
            setCartCount(filteredCart.length);
          } else {
            setCart([]);
            setCartCount(0);
          }
        } catch (error) {
          console.error("Failed to parse cart from storage event:", error);
          setCart([]);
          setCartCount(0);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [customerAuthData?.customerId]);

  // Save to localStorage with limits
  const saveToLocalStorage = (cartData) => {
    try {
      const filteredCart = filterCartByAccountType(cartData);

      if (filteredCart.length > MAX_CART_ITEMS) {
        filteredCart = filteredCart.slice(-MAX_CART_ITEMS);
      }
      const cartString = JSON.stringify(filteredCart);
      if (cartString.length > STORAGE_LIMIT) {
        filteredCart = filteredCart.slice(
          Math.floor(filteredCart.length * 0.2)
        );
        return saveToLocalStorage(filteredCart);
      }
      localStorage.setItem("webCart", cartString);
      return true;
    } catch (error) {
      console.error("Error saving to localStorage:", error);
      try {
        sessionStorage.setItem("webCart", JSON.stringify(filteredCart));
      } catch (sessionError) {
        console.error("Also failed to save to sessionStorage:", sessionError);
      }
      return false;
    }
  };

  // Add to cart - Validate accountTypeId before adding
  const addToCart = async ({
    item,
    quantity = 1,
    selectedPackage = null,
    selectedVariant = null,
    catalogueType = "product",
  }) => {
    // Check if the item's accountTypeId matches the current page's accountTypeId
    if (item?.accountTypeId !== pageDetails?.accountTypeId) {
      console.warn("Cannot add item: accountTypeId mismatch");
      return;
    }

    let cartItem = {
      ...item,
      quantity,
      selectedVariant,
      selectedPackage,
      itemType: catalogueType,
      addedAt: Date.now(),
    };

    if (!customerAuthData?.customerId) {
      const existingIndex = cart.findIndex(
        (cartItem) =>
          cartItem?._id === item?._id &&
          JSON.stringify(cartItem?.selectedVariant) ===
            JSON.stringify(selectedVariant) &&
          JSON.stringify(cartItem?.selectedPackage) ===
            JSON.stringify(selectedPackage)
      );

      let updatedCart;
      if (existingIndex >= 0) {
        updatedCart = cart.map((item, index) =>
          index === existingIndex
            ? {
                ...item,
                quantity: item.quantity + quantity,
                addedAt: Date.now(),
              }
            : item
        );
      } else {
        updatedCart = [...cart, cartItem];
      }

      saveToLocalStorage(updatedCart);
      setCart(updatedCart);
      setCartCount(updatedCart.length);
      return;
    }

    const values = {
      item: cartItem,
      customerId: customerAuthData?.customerId,
    };
    const response = await chatWidgetSideAddToCartApi(values);
    if (response?.message === "success" && response?.data) {
      const filteredCart = filterCartByAccountType(response?.data || []);
      setCart(filteredCart);
      setCartCount(filteredCart.length);
    }
  };

  // Remove from cart
  const removeFromCart = async (index) => {
    if (!customerAuthData?.customerId) {
      const updatedCart = cart.filter((_, i) => i !== index);
      saveToLocalStorage(updatedCart);
      setCart(updatedCart);
      setCartCount(updatedCart.length);
      return;
    }

    try {
      const values = { index, customerId: customerAuthData?.customerId };
      const response = await chatWidgetSideRemoveFromCartItemApi(values);
      if (response?.message === "success" && response?.data) {
        const filteredCart = filterCartByAccountType(response?.data || []);
        setCart(filteredCart);
        setCartCount(filteredCart.length);
      }
    } catch (error) {
      console.error(error);
    }
  };

  // Update cart item
  const updateCartItem = async (index, field, value) => {
    if (!customerAuthData?.customerId) {
      const updatedCart = cart.map((item, i) =>
        i === index ? { ...item, [field]: value, updatedAt: Date.now() } : item
      );
      saveToLocalStorage(updatedCart);
      setCart(updatedCart);
      setCartCount(updatedCart.length);
      return;
    }

    try {
      debouncedUpdateCartItem(
        index,
        field,
        value,
        customerAuthData?.customerId
      );
    } catch (error) {
      console.error(error);
    }
  };

  // Merge carts on login - Only merge items with matching accountTypeId
  const mergeCartsLogic = (guestCart, userCart) => {
    // Filter both carts first
    const filteredGuestCart = filterCartByAccountType(guestCart);
    const filteredUserCart = filterCartByAccountType(userCart);

    const merged = [...filteredUserCart];

    filteredGuestCart.forEach((guestItem) => {
      const existingIndex = merged.findIndex(
        (userItem) =>
          userItem._id === guestItem._id &&
          JSON.stringify(userItem.selectedVariant) ===
            JSON.stringify(guestItem.selectedVariant) &&
          JSON.stringify(userItem.selectedPackage) ===
            JSON.stringify(guestItem.selectedPackage)
      );

      if (existingIndex >= 0) {
        merged[existingIndex].quantity += guestItem.quantity;
      } else {
        merged.push(guestItem);
      }
    });

    return merged;
  };

  useEffect(() => {
    const mergeCartsOnLogin = async () => {
      if (!customerAuthData?.customerId) return;

      try {
        const guestCart = JSON.parse(localStorage.getItem("webCart") || "[]");
        const filteredGuestCart = filterCartByAccountType(guestCart);

        if (filteredGuestCart.length === 0) return;

        const userCartResponse = await getChatWidgetSideCartApi({
          customerId: customerAuthData.customerId,
        });
        const userCart = userCartResponse?.data || [];

        const mergedCart = mergeCartsLogic(guestCart, userCart);
        const saveResponse = await websiteCartSaveMergedCartApi({
          customerId: customerAuthData.customerId,
          cart: mergedCart,
        });

        if (saveResponse?.message === "success") {
          localStorage.removeItem("webCart");
          const filteredCart = filterCartByAccountType(
            saveResponse?.data || mergedCart || []
          );
          setCart(filteredCart);
          setCartCount(filteredCart.length);
        }
      } catch (error) {
        console.error("Error merging carts:", error);
      }
    };

    mergeCartsOnLogin();
  }, [customerAuthData?.customerId]);

  return (
    <CartContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateCartItem,
        customerAuthData,
        setCustomerAuthData,
        setCart,
        shippingZones, 
        setShippingZones
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
