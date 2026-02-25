"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Home, Search, ShoppingCart, MessageCircle, User } from "lucide-react";
import {
  usePathname,
  useRouter,
} from "next/navigation";
import { decryptData } from "@/utils/cryptoJS/cryptoJs";
import { socket } from "@/socket";
import { useCart } from "../../context/v1CartContext";

const MobFooter = ({
  fixedSections = {},
  baseUrl = "",
  allowedAllActions = true,
}) => {
  const { cartCount: cartItemCount } = useCart(); // Access cartCount from context
  const { section = {} } = fixedSections;
  const footerData = section?.mobFooterSection || {};

  // Socket and message count state
  const socketRef = useRef(null);
  const [messageCount, setMessageCount] = useState(0);

  const router = useRouter();
  const pathname = usePathname();
  let currentPath = pathname || "";

  const onTabChange = (item) => {
    // Reset message count when navigating to chat
    if (item?.url === "/chat") {
      setMessageCount(0);
    }

    router.push(`${baseUrl || ""}${item?.url || ""}`, {
      scroll: false,
    });
  };

  const menuItems =
    footerData?.values?.filter((item) => item.key === "Menue") || [];

  // Socket connection and message handling
  const initializeSocketConnection = useCallback(async () => {
    const sessionEncrypted = localStorage.getItem("chatSession");
    if (!sessionEncrypted) return;

    try {
      const session = await decryptData(JSON.parse(sessionEncrypted));
      if (!session) return;

      const customerId = session?.customerId || null;
      if (!customerId) return;

      if (customerId) {
        if (!socketRef.current) {
          socketRef.current = socket;
        }
        socketRef.current.emit("new-user-add", customerId);

        socketRef.current.on("connect", () => {
          socketRef.current.emit("new-user-add", customerId);
        });

        socketRef.current.on("connect_error", (err) => {
          console.log("Socket connection error: ", err.message);
        });
      }
    } catch (error) {
      console.error("Error initializing socket connection:", error);
    }
  }, [allowedAllActions, socket]);

  const handleIncomingMessage = useCallback((message) => {
    setMessageCount((prevCount) => prevCount + 1);
  }, []);

  useEffect(() => {
    initializeSocketConnection();
  }, [initializeSocketConnection]);

  useEffect(() => {
    if (!socketRef.current) return;

    socketRef.current.on(
      "get-website-chat-widget-message",
      handleIncomingMessage
    );
  }, [allowedAllActions, socketRef.current, handleIncomingMessage]);

  const iconMapping = {
    "/": Home,
    "/search": Search,
    "/cart": ShoppingCart,
    "/chat": MessageCircle,
    "/account": User,
  };

  const isActive = (path) => {
    // Handle home page
    if (path === "/") {
      return (
        baseUrl == currentPath ||
        currentPath === "/" ||
        currentPath === "" ||
        currentPath === `/${baseUrl}` ||
        currentPath === `/${baseUrl}/`
      );
    }

    // For specific paths
    if (path === "/cart") {
      return currentPath === "/cart" || currentPath.includes("/cart");
    }

    if (path === "/search") {
      return currentPath === "/search" || currentPath.includes("/search");
    }

    if (path === "/chat") {
      return currentPath === "/chat" || currentPath.includes("/chat");
    }

    if (path === "/account") {
      return currentPath === "/account" || currentPath.includes("/account");
    }

    return currentPath === path;
  };

  const renderNavItem = (item, index) => {
    const IconComponent = iconMapping?.[item?.url || "/"] || Home;
    const isChatItem = item?.url === "/chat";
    const badge = item.url == "/cart" ? cartItemCount : 0;
    return (
      <div key={`${item?.url}-${index}`} className="group relative">
        <button
          onClick={() => onTabChange(item)}
          className={`relative flex flex-col items-center space-y-1 px-2 py-1 rounded-lg transition-colors ${
            isActive(item.url)
              ? "text-blue-600"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          <div className="relative">
            <IconComponent className="h-5 w-5" />
            {badge > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                {badge > 9 ? "9+" : badge}
              </span>
            )}
            {isChatItem && messageCount > 0 && (
              <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {messageCount}
              </span>
            )}
          </div>
          <span className="text-xs font-medium">{item.value}</span>
        </button>
      </div>
    );
  };

  return (
    <>
      <main className="flex-1 overflow-auto"></main>
      <nav className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-2 py-1 z-40">
        <div className="flex justify-around items-center">
          {menuItems.map((item, index) => renderNavItem(item, index))}
        </div>
      </nav>
    </>
  );
};

export default MobFooter;
