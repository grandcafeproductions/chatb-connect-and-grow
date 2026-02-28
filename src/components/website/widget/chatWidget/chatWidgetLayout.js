"use client";
import { useEffect, useState } from "react";
import DefaultChatWidget from "./defaultChatWidgetUi/chatWidget";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
// import ECommerceV2ChatWidget from "../../templates/eCommerceV2/widget/chatWidget/chatWidget";

const CHAT_WIDGET_COMPONENTS = {
  // Add other templates as needed
};

const ChatWidgetLayout = ({
  widgetData = null,
  allowedAllActions = true,
  baseUrl = "",
}) => {
  console.log(widgetData?._id, "widgetData");
  const [defaultWidgetOpen, setDefaultWidgetOpen] = useState(false);
  const searchParams = useSearchParams();
  const chatOpen = searchParams.get("chat") || "";
  const router = useRouter();
  const pathname = usePathname();
  // const ChatUI = ECommerceV2ChatWidget || DefaultChatWidget;
  const ChatUI = DefaultChatWidget;
  const [viewMode, setViewMode] = useState(null);

  useEffect(() => {
    const handleResize = () => {
      setViewMode(window.innerWidth <= 768 ? "mobile" : "desktop");
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const reopenWidget = () => {
    setDefaultWidgetOpen(true);
    const params = new URLSearchParams(searchParams);
    params.delete("chat");
    params.delete("source");
    router.replace(`${pathname}?${params.toString()}`);
  };

  // Handle chat open from URL parameter
  useEffect(() => {
    if (!allowedAllActions) return;

    if (chatOpen === "open") {
      if (!defaultWidgetOpen) {
        reopenWidget();
      } else {
        setDefaultWidgetOpen(false);
        const timeout = setTimeout(reopenWidget, 10);
        return () => clearTimeout(timeout);
      }
    }
  }, [chatOpen, allowedAllActions]);

  // Initialize widget open state
  useEffect(() => {
    if (!allowedAllActions) return;

    const hasWidgetBeenOpened = localStorage.getItem("chatWidgetOpened");
    if (!hasWidgetBeenOpened) {
      setDefaultWidgetOpen(true);
      localStorage.setItem("chatWidgetOpened", "true");
    }
  }, [allowedAllActions]);

  // Handle desktop view mode routing
  useEffect(() => {
    if (viewMode === "desktop" && pathname === "/chat") {
      const prevUrl =
        document.referrer &&
        document.referrer.startsWith(window.location.origin)
          ? document.referrer.replace(window.location.origin, "")
          : null;

      let targetUrl = "/"; // default
      if (prevUrl) {
        targetUrl = prevUrl.includes("?")
          ? `${prevUrl}&chat=open`
          : `${prevUrl}?chat=open`;
      } else {
        targetUrl = "/?chat=open";
      }

      router.replace(`${baseUrl}${targetUrl}`);
    }
  }, [viewMode, pathname, router, baseUrl]);

  // Validate widget data
  useEffect(() => {
    if (!allowedAllActions) return;
    if (!widgetData?.settings) {
      // router.push(`${baseUrl}/`);
    }
  }, [widgetData, allowedAllActions, router, baseUrl]);

  // Early return if no widget data
  if (!widgetData) {
    return null;
  }

  return (
    <ChatUI
      viewMode={viewMode}
      widgetData={widgetData}
      allowedAllActions={allowedAllActions}
      defaultWidgetOpen={defaultWidgetOpen}
    />
  );
};

export default ChatWidgetLayout;
