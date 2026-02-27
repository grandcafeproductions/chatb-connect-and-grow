"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { X, MessageCircle, ArrowLeft } from "lucide-react";
import ChatTabs from "./chatTabs";
import NewChatTab from "./newChatTab";
import HistoryTab from "./historyTab";
import "./chatWidget.css";
import { decryptData } from "@/utils/cryptoJS/cryptoJs";
import { socket } from "@/socket";
import { FaPowerOff } from "react-icons/fa";
import { useRouter, useSearchParams } from "next/navigation";

function ChatWidget({
  viewMode = "desktop",
  widgetData = {},
  allowedAllActions = true,
  defaultWidgetOpen = false,
}) {
  const searchParams = useSearchParams();
  const source = searchParams.get("source");

  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(
    source ? (source == "orders" ? "history" : "chat") : "chat",
  );
  const socketRef = useRef(null);
  const [login, setLogin] = useState(false);
  const [messageCount, setMessageCount] = useState(0);
  const router = useRouter();
  const [isMobile, setIsMobile] = useState(false);
  const isMobileView = viewMode === "mobile";
  const isFloatingMobileWidget =
    isMobileView && widgetData?.settings?.showOnMobile === true;

  useEffect(() => {
    if (defaultWidgetOpen) {
      setIsOpen(true);
    }
  }, [defaultWidgetOpen]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const primaryColor = widgetData?.settings?.themeColor
    ? widgetData.settings.themeColor
    : "#10B981";

  const clearSession = async () => {
    router.push("/logout");
  };

  const checkLoginOrNot = async () => {
    const sessionEncrypted = localStorage.getItem("chatSession");
    if (!sessionEncrypted) {
      setLogin(false);
      return;
    }

    // Decrypt and validate session structure
    const session = await decryptData(JSON.parse(sessionEncrypted));
    if (!session?.customerId) {
      setLogin(false);
      return;
    }
    setLogin(true);
  };

  useEffect(() => {
    if (allowedAllActions) {
      checkLoginOrNot();
    }
  }, []);

  const toggleWidget = () => {
    if (!allowedAllActions) return;
    setIsOpen(!isOpen);
    setActiveTab("chat");
  };

  const handleTabChange = (tab) => {
    if (!allowedAllActions) return;
    setActiveTab(tab);
  };

  const initializeSocketConnection = async () => {
    if (!allowedAllActions) return;

    const sessionEncrypted = localStorage.getItem("chatSession");
    if (!sessionEncrypted) return;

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
  };

  useEffect(() => {
    initializeSocketConnection();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
      window.removeEventListener("beforeunload", () => {
        if (socketRef.current) {
          socketRef.current.disconnect();
        }
      });
    };
  }, [allowedAllActions]);

  const handleIncomingMessage = useCallback((message) => {
    setMessageCount((prevCount) => prevCount + 1);
  }, []);

  useEffect(() => {
    if (!allowedAllActions) return;
    if (!socketRef.current) return;

    socketRef.current.on(
      "get-website-chat-widget-message",
      handleIncomingMessage,
    );
  }, [allowedAllActions, socketRef.current, handleIncomingMessage]);

  useEffect(() => {
    if (!allowedAllActions) return;

    if (messageCount > 0 && isOpen && activeTab === "chat") {
      setMessageCount(0);
    }
  }, [allowedAllActions, isOpen, activeTab, messageCount]);

  useEffect(() => {
    const shouldLockScroll = isFloatingMobileWidget && isOpen;
    if (!shouldLockScroll) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFloatingMobileWidget, isOpen]);

  const onClose = () => {
    setIsOpen(false);
  };
  const handleChatClick = () => {
    if (!allowedAllActions) return;
    setIsOpen(!isOpen);
    setActiveTab("chat");
  };

  if (isFloatingMobileWidget) {
    return (
      <>
        {!isOpen && (
          <button
            onClick={handleChatClick}
            style={{ backgroundColor: primaryColor }}
            className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center group"
          >
            <MessageCircle className="h-6 w-6" />
            {messageCount > 0 && (
              <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {messageCount}
              </span>
            )}

            <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              Need help? Chat with us!
            </div>
          </button>
        )}

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-50 bg-gray-50 flex flex-col overflow-hidden"
              style={{
                height: "100dvh",
                paddingTop: "env(safe-area-inset-top, 0px)",
                paddingBottom: "env(safe-area-inset-bottom, 0px)",
              }}
            >
              <div className="sticky top-0 z-20 bg-white">
                <div className="bg-white border-b border-gray-200 px-3 py-3 flex items-center justify-between flex-shrink-0">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setIsOpen(false)}
                      className="text-black hover:bg-gray-100 rounded-full p-2 transition-colors"
                    >
                      <ArrowLeft size={22} />
                    </button>
                    <div>
                      <h1 className="font-semibold text-black text-lg">
                        {widgetData?.settings?.headerTitle || "Chat with us"}
                      </h1>
                      <p className="text-xs text-green-600">Online</p>
                    </div>
                  </div>
                  {login && (
                    <button
                      onClick={clearSession}
                      disabled={!allowedAllActions}
                      className="text-gray-600 hover:text-black hover:bg-gray-100 rounded-full p-2.5 transition-colors"
                    >
                      <FaPowerOff size={20} />
                    </button>
                  )}
                </div>

                <ChatTabs
                  activeTab={activeTab}
                  onTabChange={handleTabChange}
                  primaryColor={primaryColor}
                  disabled={!allowedAllActions}
                />
              </div>

              <div className="flex-1 bg-gray-50 min-h-0 overflow-hidden">
                {activeTab === "chat" ? (
                  <NewChatTab
                    primaryColor={primaryColor}
                    disabled={!allowedAllActions}
                    widgetData={widgetData}
                    checkLoginOrNot={checkLoginOrNot}
                    viewMode={viewMode}
                  />
                ) : (
                  <HistoryTab
                    primaryColor={primaryColor}
                    disabled={!allowedAllActions}
                    login={login}
                  />
                )}
              </div>
            </div>
          </>
        )}
      </>
    );
  } else if (!isOpen && viewMode == "desktop" && !isMobile)
    return (
      <button
        onClick={handleChatClick}
        style={{ backgroundColor: primaryColor }}
        className="fixed bottom-6 right-6 w-14 h-14  text-white rounded-full shadow-lg hover:bg-blue-700 transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center group"
      >
        <MessageCircle className="h-6 w-6" />
        {messageCount > 0 && (
          <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            {messageCount}
          </span>
        )}

        <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Need help? Chat with us!
        </div>
      </button>
    );

  return viewMode == "desktop" && !isMobile ? (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div
            style={{ backgroundColor: primaryColor }}
            className="flex items-center justify-between p-4 border-b text-white"
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-lg font-semibold">
                  {widgetData?.settings?.headerTitle || "Chat with us"}
                </h2>
                <p className="text-sm opacity-90">{`We're here to help!`}</p>
              </div>
            </div>
            <div>
              {login ? (
                <button
                  className="close-button"
                  onClick={clearSession}
                  disabled={!allowedAllActions}
                >
                  <FaPowerOff size={18} className="ml-1" />
                </button>
              ) : null}
              <button
                onClick={onClose}
                className="p-2 text-white hover:bg-white hover:bg-opacity-20 rounded-lg transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>
          <ChatTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            primaryColor={primaryColor}
            disabled={!allowedAllActions}
          />
          {allowedAllActions && (
            <div className="chat-content">
              {activeTab === "chat" ? (
                <NewChatTab
                  primaryColor={primaryColor}
                  disabled={!allowedAllActions}
                  widgetData={widgetData}
                  checkLoginOrNot={checkLoginOrNot}
                  viewMode={viewMode}
                />
              ) : (
                <HistoryTab
                  primaryColor={primaryColor}
                  disabled={!allowedAllActions}
                  login={login}
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  ) : viewMode == "mobile" ? (
    <>
      <div
        className="fixed inset-0 z-50 bg-gray-50 flex flex-col overflow-hidden"
        style={{
          height: "100dvh",
          paddingTop: "env(safe-area-inset-top, 0px)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <div className="sticky top-0 z-20 bg-white">
          <div className="bg-white border-b border-gray-200 px-3 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => window.history.back()}
                className="text-black hover:bg-gray-100 rounded-full p-2 transition-colors"
              >
                <ArrowLeft size={22} />
              </button>
              <div>
                <h1 className="font-semibold text-black text-lg">
                  {widgetData?.settings?.headerTitle || "Chat with us"}
                </h1>
                <p className="text-xs text-green-600">Online</p>
              </div>
            </div>
            {login && (
              <button
                onClick={clearSession}
                disabled={!allowedAllActions}
                className="text-gray-600 hover:text-black hover:bg-gray-100 rounded-full p-2.5 transition-colors"
              >
                <FaPowerOff size={20} />
              </button>
            )}
          </div>

          <ChatTabs
            activeTab={activeTab}
            onTabChange={handleTabChange}
            primaryColor={primaryColor}
            disabled={!allowedAllActions}
          />
        </div>

        {/* <div className="bg-white border-b border-gray-200 px-3 flex-shrink-0">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab("chat")}
              className={`py-3 border-b-2 font-medium transition-colors text-sm ${
                activeTab === "chat"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              Chat
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`py-3 border-b-2 font-medium transition-colors text-sm ${
                activeTab === "history"
                  ? "border-black text-black"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              History
            </button>
          </div>
        </div> */}

        <div className="flex-1 bg-gray-50 min-h-0 overflow-hidden">
          {activeTab === "chat" ? (
            <NewChatTab
              primaryColor={primaryColor}
              disabled={!allowedAllActions}
              widgetData={widgetData}
              checkLoginOrNot={checkLoginOrNot}
              viewMode={viewMode}
            />
          ) : (
            <HistoryTab
              primaryColor={primaryColor}
              disabled={!allowedAllActions}
              login={login}
            />
          )}
        </div>
      </div>
    </>
  ) : null;
}

// const ChatWidget = ({
//   viewMode = "desktop",
//   widgetData = {},
//   allowedAllActions = false,
//   defaultWidgetOpen = false,
// }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState("chat");
//   const socketRef = useRef(null);
//   const [login, setLogin] = useState(false);
//   const [messageCount, setMessageCount] = useState(0);
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     if (defaultWidgetOpen) {
//       setIsOpen(true);
//     }
//   }, [defaultWidgetOpen]);

//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 768);
//     };

//     handleResize();
//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const primaryColor = widgetData?.settings?.themeColor
//     ? widgetData.settings.themeColor
//     : "#10B981";

//   const clearSession = () => {
//     localStorage.removeItem("chatSession");
//     localStorage.removeItem("userAccessToken");
//     localStorage.removeItem("chatWidgetOpened");
//     document.cookie = "chatSession=; Max-Age=0; path=/";
//     setLogin(false);
//     // Disconnect socket if active
//     if (socketRef.current) {
//       socketRef.current.disconnect();
//       socketRef.current = null; // Optional: clear the ref
//     }
//     toggleWidget();
//     setActiveTab("history");
//   };

//   const checkLoginOrNot = async () => {
//     const sessionEncrypted = localStorage.getItem("chatSession");
//     if (!sessionEncrypted) {
//       setLogin(false);
//       return;
//     }

//     // Decrypt and validate session structure
//     const session = await decryptData(JSON.parse(sessionEncrypted));
//     if (!session?.customerId) {
//       setLogin(false);
//       return;
//     }
//     setLogin(true);
//   };

//   useEffect(() => {
//     if (allowedAllActions) {
//       checkLoginOrNot();
//     }
//   }, []);

//   const toggleWidget = () => {
//     if (!allowedAllActions) return;
//     setIsOpen(!isOpen);
//     setActiveTab("chat");
//   };

//   const handleTabChange = (tab) => {
//     if (!allowedAllActions) return;
//     setActiveTab(tab);
//   };

//   const initializeSocketConnection = async () => {
//     if (!allowedAllActions) return;

//     const sessionEncrypted = localStorage.getItem("chatSession");
//     if (!sessionEncrypted) return;

//     const session = await decryptData(JSON.parse(sessionEncrypted));
//     if (!session) return;

//     const customerId = session?.customerId || null;
//     if (!customerId) return;

//     if (customerId) {
//       if (!socketRef.current) {
//         socketRef.current = socket;
//       }

//       socketRef.current.emit("new-user-add", customerId);

//       socketRef.current.on("connect", () => {
//         socketRef.current.emit("new-user-add", customerId);
//       });

//       socketRef.current.on("connect_error", (err) => {
//         console.log("Socket connection error: ", err.message);
//       });
//     }
//   };

//   useEffect(() => {
//     initializeSocketConnection();

//     return () => {
//       if (socketRef.current) {
//         socketRef.current.disconnect();
//       }
//       window.removeEventListener("beforeunload", () => {
//         if (socketRef.current) {
//           socketRef.current.disconnect();
//         }
//       });
//     };
//   }, [allowedAllActions]);

//   const handleIncomingMessage = useCallback((message) => {
//     setMessageCount((prevCount) => prevCount + 1);
//   }, []);

//   useEffect(() => {
//     if (!allowedAllActions) return;
//     if (!socketRef.current) return;

//     socketRef.current.on(
//       "get-website-chat-widget-message",
//       handleIncomingMessage
//     );
//   }, [allowedAllActions, socketRef.current, handleIncomingMessage]);

//   useEffect(() => {
//     if (!allowedAllActions) return;

//     if (messageCount > 0 && isOpen && activeTab === "chat") {
//       setMessageCount(0);
//     }
//   }, [allowedAllActions, isOpen, activeTab, messageCount]);

//   if (viewMode === "mobile" && widgetData?.settings?.showOnMobile === true) {
//     return (
//       <>
//         <div className="chat-widget-container">
//           {/* Widget Toggle Button */}
//           <div
//             className={`chat-toggle-button ${isOpen ? "open" : ""} ${
//               !allowedAllActions ? "disabled" : ""
//             }`}
//             onClick={toggleWidget}
//             style={{ "--primary-color": primaryColor }}
//           >
//             {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
//             {messageCount > 0 && (
//               <span className="absolute right-0 top-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
//                 {messageCount}
//               </span>
//             )}
//           </div>

//           {/* Chat Widget */}
//           <div className={`chat-widget ${isOpen ? "open" : "closed"}`}>
//             <div
//               className="chat-header"
//               style={{ "--primary-color": primaryColor }}
//             >
//               <div className="header-content">
//                 <div className="header-avatar">
//                   <MessageCircle size={20} />
//                 </div>
//                 <div className="header-info">
//                   <h3>{widgetData?.settings?.headerTitle || "Chat with us"}</h3>
//                   <span className="status">Online</span>
//                 </div>
//               </div>
//               {login && (
//                 <button
//                   className="close-button"
//                   onClick={clearSession}
//                   disabled={!allowedAllActions}
//                 >
//                   <FaPowerOff size={18} className="ml-1" />
//                 </button>
//               )}
//             </div>

//             <ChatTabs
//               activeTab={activeTab}
//               onTabChange={handleTabChange}
//               primaryColor={primaryColor}
//               disabled={!allowedAllActions}
//             />

//             {allowedAllActions && (
//               <div className="chat-content">
//                 {activeTab === "chat" ? (
//                   <NewChatTab
//                     primaryColor={primaryColor}
//                     disabled={!allowedAllActions}
//                     widgetData={widgetData}
//                     checkLoginOrNot={checkLoginOrNot}
//                     viewMode={viewMode}
//                   />
//                 ) : (
//                   <HistoryTab
//                     primaryColor={primaryColor}
//                     disabled={!allowedAllActions}
//                     login={login}
//                   />
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </>
//     );
//   }

//   return viewMode == "desktop" && !isMobile ? (
//     <div className="chat-widget-container">
//       {/* Widget Toggle Button */}
//       <div
//         className={`chat-toggle-button ${isOpen ? "open" : ""} ${
//           !allowedAllActions ? "disabled" : ""
//         }`}
//         onClick={toggleWidget}
//         style={{ "--primary-color": primaryColor }}
//       >
//         {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
//         {messageCount > 0 && (
//           <span className="absolute right-0 top-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
//             {messageCount}
//           </span>
//         )}
//       </div>

//       {/* Chat Widget */}
//       <div className={`chat-widget ${isOpen ? "open" : "closed"} min-h-[60vh] max-h-[80vh]`}>
//         <div
//           className="chat-header"
//           style={{ "--primary-color": primaryColor }}
//         >
//           <div className="header-content">
//             <div className="header-avatar">
//               <MessageCircle size={20} />
//             </div>
//             <div className="header-info">
//               <h3>{widgetData?.settings?.headerTitle || "Chat with us"}</h3>
//               <span className="status">Online</span>
//             </div>
//           </div>
//           {login && (
//             <button
//               className="close-button"
//               onClick={clearSession}
//               disabled={!allowedAllActions}
//             >
//               <FaPowerOff size={18} className="ml-1" />
//             </button>
//           )}
//         </div>

//         <ChatTabs
//           activeTab={activeTab}
//           onTabChange={handleTabChange}
//           primaryColor={primaryColor}
//           disabled={!allowedAllActions}
//         />

//         {allowedAllActions && (
//           <div className="chat-content">
//             {activeTab === "chat" ? (
//               <NewChatTab
//                 primaryColor={primaryColor}
//                 disabled={!allowedAllActions}
//                 widgetData={widgetData}
//                 checkLoginOrNot={checkLoginOrNot}
//                 viewMode={viewMode}
//               />
//             ) : (
//               <HistoryTab
//                 primaryColor={primaryColor}
//                 disabled={!allowedAllActions}
//                 login={login}
//               />
//             )}
//           </div>
//         )}
//       </div>
//     </div>
//   ) : viewMode == "mobile" ? (
//     <>
//       <div className="bg-gray-50 h-screen flex flex-col overflow-hidden">
//         {/* Header */}
//         <div className="bg-white border-b border-gray-200 px-3 py-3 flex items-center justify-between flex-shrink-0 safe-area-inset-top">
//           <div className="flex items-center space-x-3">
//             <button
//               onClick={() => window.history.back()}
//               className="text-black hover:bg-gray-100 rounded-full p-2 transition-colors"
//             >
//               <ArrowLeft size={22} />
//             </button>
//             <div>
//               <h1 className="font-semibold text-black text-lg">Crafics</h1>
//               <p className="text-xs text-green-600">Online</p>
//             </div>
//           </div>
//           {login && (
//             <button
//               onClick={clearSession}
//               className="text-gray-600 hover:text-black hover:bg-gray-100 rounded-full p-2.5 transition-colors"
//             >
//               <LogOut size={20} />
//             </button>
//           )}
//         </div>

//         {/* Tabs */}
//         <div className="bg-white border-b border-gray-200 px-3 flex-shrink-0">
//           <div className="flex space-x-8">
//             <button
//               onClick={() => setActiveTab("chat")}
//               className={`py-3 border-b-2 font-medium transition-colors text-sm ${
//                 activeTab === "chat"
//                   ? "border-black text-black"
//                   : "border-transparent text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               Chat
//             </button>
//             <button
//               onClick={() => setActiveTab("history")}
//               className={`py-3 border-b-2 font-medium transition-colors text-sm ${
//                 activeTab === "history"
//                   ? "border-black text-black"
//                   : "border-transparent text-gray-500 hover:text-gray-700"
//               }`}
//             >
//               History
//             </button>
//           </div>
//         </div>

//         {/* Content */}
//         <div className="flex-1 bg-gray-50 min-h-0">
//           {activeTab === "chat" ? (
//             <NewChatTab
//               primaryColor={primaryColor}
//               disabled={!allowedAllActions}
//               widgetData={widgetData}
//               checkLoginOrNot={checkLoginOrNot}
//               viewMode={viewMode}
//             />
//           ) : (
//             <HistoryTab
//               primaryColor={primaryColor}
//               disabled={!allowedAllActions}
//               login={login}
//             />
//           )}
//         </div>
//       </div>
//     </>
//   ) : null;
// };

export default ChatWidget;
