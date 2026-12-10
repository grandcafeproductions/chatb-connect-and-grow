import React, { useState, useRef, useEffect, useCallback } from "react";
import { Send } from "lucide-react";
import MessageBubble from "./messageBubble";
import CountryCodeSelector from "./countryCodeSelector";
import TypingIndicator from "./typingIndicator";
import { setCustomerToken, removeCustomerToken } from "@/utils/tokenKey";

import {
  getCatalogueProductsTotalAmountApi,
  getChatWidgetSideCartApi,
  getPaymentIntegrationDataInChatWidgetApi,
  websiteCartSaveMergedCartApi,
  websiteChatWidgetCancelOrderRequestApi,
  websiteChatWidgetGetChatMessagesApi,
  websiteChatWidgetSendMessageApi,
  websiteChatWidgetSendMessageQuickReplyApi,
  websiteChatWidgetSendPhoneNumberOtpApi,
  websiteChatWidgetVerifyPhoneNumberOtpApi,
  websiteVerifySessionOnServer,
} from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { decryptData, encryptData } from "@/utils/cryptoJS/cryptoJs";
import AlertModal from "@/components/ui/modal/alertModal";
import { socket } from "@/socket";
import { CiMenuKebab } from "react-icons/ci";
import { formatToINR } from "@/utils/price/priceUtil";
import ChatInput from "./chatInput";
import TopicSelector from "./topicSelector/topicSelector";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import DirectBuySummary from "./directBuy/directBuySummary";
import SendEnquiryRequestSummary from "./sendEnquiryRequest/sendEnquiryRequestSummary";
import WithoutLoginCartSummary from "./withoutLoginCartSummary/withoutLoginCartSummary";
import ChatWidgetPayment from "./chatWidgetPayment/chatWidgetPayment";

const CHAT_WIDGET_PARTNER_LEAD_KEY = "chatWidgetPartnerLead";

const NewChatTab = ({
  primaryColor,
  widgetData,
  checkLoginOrNot,
  viewMode,
}) => {
  const [customerAuthData, setCustomerAuthData] = useState(null);
  const [currentStep, setCurrentStep] = useState("initial");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [countryCode, setCountryCode] = useState("+91");
  const [verificationCode, setVerificationCode] = useState("");
  const [topicSelectionDefaultView, setTopicSelectionDefaultView] =
    useState("topic");
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const [paymentIntegrationData, setPaymentIntegrationData] = useState(null);

  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const source = searchParams.get("source");
  const [recallQuerySource, setRecallQuerySource] = useState(null);

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const [allMessages, setAllMessages] = useState([]);
  const [orders, setOrders] = useState([]);

  const scrollAreaRef = useRef(null);
  const socketRef = useRef(null);
  socketRef.current = socket;

  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  // const scrollAreaRef = useRef(null);
  const scrollHeightRef = useRef(0);
  const currentScrollTopRef = useRef(0);
  const isInitialMountRef = useRef(true);

  const escapeHtml = (value = "") =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const getPartnerLeadDraft = () => {
    if (typeof window === "undefined") return null;
    try {
      const raw = localStorage.getItem(CHAT_WIDGET_PARTNER_LEAD_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      if (!data?.name || !data?.phone || !data?.email) return null;
      return data;
    } catch (error) {
      console.error("Failed to parse partner lead draft:", error);
      return null;
    }
  };

  const removePartnerLeadDraft = () => {
    if (typeof window === "undefined") return;
    localStorage.removeItem(CHAT_WIDGET_PARTNER_LEAD_KEY);
  };

  const buildPartnerLeadMessage = (leadData = {}) => {
    const fields = [
      { label: "Type", value: leadData.formType === "demo" ? "Partner Demo" : "Partner Enquiry" },
      { label: "Name", value: leadData.name },
      { label: "Company", value: leadData.company },
      { label: "Role", value: leadData.role },
      { label: "Phone", value: leadData.phone },
      { label: "Email", value: leadData.email },
      { label: "Website", value: leadData.website },
      { label: "Instagram", value: leadData.instagram },
      { label: "Referral", value: leadData.referral },
      { label: "Preferred Date & Time", value: leadData.datetime },
    ].filter((field) => field.value);

    const rows = fields
      .map(
        (field) => `
          <div class="flex justify-between gap-3 border-b border-gray-200 dark:border-gray-600 py-1.5">
            <span class="text-gray-500 dark:text-gray-400 shrink-0">${escapeHtml(field.label)}</span>
            <span class="text-right font-medium max-w-[60%] whitespace-normal break-words [overflow-wrap:anywhere] overflow-hidden">${escapeHtml(field.value)}</span>
          </div>
        `
      )
      .join("");

    return `
      <div class="flex flex-col gap-2 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-4 text-sm text-gray-700 dark:text-gray-200 max-w-sm">
        <h3 class="font-semibold text-[var(--primary-color)] dark:text-[var(--primary-color-dark)]">Partner Lead Request</h3>
        <div class="flex flex-col">${rows}</div>
      </div>
    `;
  };

  const loadMessages = useCallback(async (pageNum = 1, isLoadMore = false) => {
    if (currentStep !== "chat-active") {
      return;
    }
    try {
      if (!isLoadMore) {
        setLoading(true);
      } else {
        setIsLoadingMore(true);

        // Save current scroll position before loading more
        if (scrollAreaRef.current) {
          currentScrollTopRef.current = scrollAreaRef.current.scrollTop;
          scrollHeightRef.current = scrollAreaRef.current.scrollHeight;
        }
      }
      const response = await websiteChatWidgetGetChatMessagesApi({
        page: pageNum,
        limit: 30, // Increased for better loading
      });

      if (response?.messages?.length > 0) {
        const newMessages = response.messages;
        const total = response.pagination?.totalMessages || 0;

        if (!isLoadMore) {
          // Initial load - set messages as is
          setAllMessages(newMessages);
        } else {
          // Load more - add older messages at the beginning
          setAllMessages((prev) => {
            // Filter out duplicates
            const existingIds = new Set(prev.map((msg) => msg._id));
            const uniqueNewMessages = newMessages.filter(
              (msg) => !existingIds.has(msg._id)
            );

            return [...uniqueNewMessages, ...prev];
          });
        }

        // Check if more messages exist
        const loadedCount = pageNum * 30;
        setHasMore(loadedCount < total);

        if (pageNum == 1) {
          setTimeout(() => {
            if (scrollAreaRef.current) {
              scrollAreaRef.current.scrollTop =
                scrollAreaRef.current.scrollHeight;
            }
          }, 100);
        }
      } else {
        setAllMessages([
          {
            _id: "1",
            message: "Please enter your WhatsApp number to start chat",
            sender: "system",
            createdAt: response?.messages[0]?.createdAt || new Date(),
          },
        ]);
      }
    } catch (error) {
      console.error("Error loading messages:", error);
      setHasMore(false);
    } finally {
      setLoading(false);
      setIsLoadingMore(false);
    }
  }, [currentStep]);
  // 2. Fixed handleScroll with debounce
  const handleScroll = useCallback(() => {
    if (!scrollAreaRef.current || isLoadingMore || !hasMore || loading) return;

    const { scrollTop, scrollHeight, clientHeight } = scrollAreaRef.current;

    // If user scrolls to top (within 100px), load more messages
    if (scrollTop < 100 && !isLoadingMore) {
      loadMoreMessages();
    }
  }, [isLoadingMore, hasMore, loading]);

  // 3. Separate function for loading more messages
  const loadMoreMessages = useCallback(async () => {
    if (isLoadingMore || !hasMore) return;

    const nextPage = page + 1;
    setPage(nextPage);
    await loadMessages(nextPage, true);
  }, [page, isLoadingMore, hasMore, loadMessages]);

  // 4. Preserve scroll position after loading more
  useEffect(() => {
    if (!isLoadingMore && scrollAreaRef.current && page > 1) {
      const newScrollHeight = scrollAreaRef.current.scrollHeight;
      const heightDifference = newScrollHeight - scrollHeightRef.current;

      // Set scroll position to maintain user's position
      scrollAreaRef.current.scrollTop =
        currentScrollTopRef.current + heightDifference;
    }
  }, [isLoadingMore, page]);

  // 5. Load initial messages
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      setPage(1);
      loadMessages(1, false);
    }
  }, [loadMessages]);

  // 6. Reset when customer changes
  useEffect(() => {
    if (currentStep == "chat-active") {
      setAllMessages([]);
      setPage(1);
      setHasMore(true);
      isInitialMountRef.current = true;
      loadMessages(1, false);
    }
  }, [currentStep]);

  // 7. Add scroll listener with throttling
  useEffect(() => {
    const scrollArea = scrollAreaRef.current;
    if (!scrollArea) return;

    let timeoutId;
    const throttledHandleScroll = () => {
      if (timeoutId) return;

      timeoutId = setTimeout(() => {
        handleScroll();
        timeoutId = null;
      }, 100); // Throttle to 100ms
    };

    scrollArea.addEventListener("scroll", throttledHandleScroll);
    return () => {
      scrollArea.removeEventListener("scroll", throttledHandleScroll);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [handleScroll]);

  // Enhanced storage management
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
    )}; Secure; SameSite=Strict; path=/; max-age=${expiration / 1000}`;
  };

  const clearSession = () => {
    localStorage.removeItem("chatSession");
    removeCustomerToken();
    document.cookie = "chatSession=; Max-Age=0; path=/";
    document.cookie = "chatSession=; Max-Age=0";

    setAllMessages([
      {
        _id: "1",
        message: "Please enter your WhatsApp number to start chat",
        sender: "system",
        createdAt: new Date(),
      },
    ]);
    setCurrentStep("phone-entry");
    // Disconnect socket if active
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null; // Optional: clear the ref
    }
  };

  useEffect(() => {
    const checkSession = async () => {
      try {
        const sessionEncrypted = localStorage.getItem("chatSession");
        if (!sessionEncrypted) {
          clearSession();
          return;
        }

        // Decrypt and validate session structure
        const session = await decryptData(JSON.parse(sessionEncrypted));
        if (!session?.customerId) {
          clearSession();
          return;
        }

        // Normalize domains for comparison
        const normalizeDomain = (domain) =>
          domain.replace(/^www\./, "").toLowerCase();

        const currentDomain = normalizeDomain(window.location.hostname);
        const sessionDomain = normalizeDomain(session.hostname);

        // Check expiration with 100-hour validity and 5-minute buffer
        const expiresAt = new Date(session.expiresAt);
        const now = new Date();
        const bufferTime = 5 * 60 * 1000; // 5 minutes in milliseconds
        const sessionDuration = 100 * 60 * 60 * 1000; // 100 hours in milliseconds

        // Session is valid if:
        // 1. Current time is before expiration (with buffer)
        // 2. Session hasn't existed longer than 100 hours
        const isValidTime =
          expiresAt > new Date(now.getTime() - bufferTime) &&
          now - new Date(session.expiresAt) < sessionDuration;

        if (currentDomain !== sessionDomain || !isValidTime) {
          clearSession();
          return;
        }

        try {
          const response = await websiteVerifySessionOnServer({
            customerId: session.customerId,
            phoneNumber: session.phoneNumber,
            countryCode: session.countryCode,
            subdomain: session.hostname,
          });

          if (response?.message === "success") {
            setCustomerAuthData(session);
            setPhoneNumber(session.phoneNumber);
            setCountryCode(session.countryCode);
            setCurrentStep("chat-active");
            return; // Exit on success
          }
        } catch (error) {
          console.error(
            "Session verification failed (attempt left: ${retries})",
            error
          );
        }

        // If all retries fail
        clearSession();
      } catch (error) {
        console.error("Session check error:", error);
        clearSession();
      } finally {
        checkLoginOrNot?.();
      }
    };

    checkSession();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [isTyping]);

  const addMessage = (text, sender) => {
    const newMessage = {
      _id: Date.now().toString(),
      message: text,
      type: "text",
      sender: sender,
      createdAt: new Date(),
    };
    setAllMessages((prev) => [...prev, newMessage]);
    // setMessages((prev) => [...prev, newMessage]);
  };

  const getDisplayDateLabel = () =>
    new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

  const getActionCandidates = () => {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const candidates = {
      phone:
        widgetData?.phoneNumber ||
        widgetData?.contactPhone ||
        widgetData?.businessPhone ||
        widgetData?.businessDetails?.phone ||
        widgetData?.contact?.phone ||
        "",
      link:
        widgetData?.websiteUrl ||
        widgetData?.domainUrl ||
        widgetData?.businessUrl ||
        widgetData?.contact?.website ||
        currentUrl,
    };

    return {
      primaryAction: candidates.phone
        ? {
            label: "Call",
            actionType: "call",
            phone: candidates.phone,
          }
        : null,
      secondaryAction: candidates.link
        ? {
            label: "Link",
            actionType: "link",
            href: candidates.link,
          }
        : null,
    };
  };

  const simulateTyping = (callback) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      callback();
    }, 2000);
  };

  const handlePhoneSubmit = async () => {
    if (!phoneNumber.trim()) return;

    const fullNumber = `${countryCode} ${phoneNumber}`;
    addMessage(fullNumber, "user");

    try {
      simulateTyping(() => {
        addMessage(
          "We are establishing communication in shared WhatsApp number",
          "user"
        );
      });
      const response = await websiteChatWidgetSendPhoneNumberOtpApi({
        phoneNumber: phoneNumber,
        countryCode: countryCode,
        subdomain: window.location.hostname,
      });

      if (response?.message == "success") {
        setCurrentStep("code-verification");
        addMessage(
          "We have sent a verification code to your WhatsApp number.",
          "system"
        );
      } else {
        addMessage(
          "Failed to send verification code. Please check your number and try again.",
          "system"
        );
        return;
      }
    } catch (error) {
      console.error("Error verifying phone number:", error);
      addMessage("Failed to verify phone number. Please try again.", "system");
      return;
    }
  };

  const handleConnectSocket = async (customerId) => {
    if (!customerId) {
      return;
    }
    if (customerId) {
      if (!socketRef.current) {
        socketRef.current = socket;
      }

      if (!socketRef.current.connected) {
        socketRef.current.connect();
      }

      socketRef.current.off("connect").off("connect_error"); // clear old listeners

      socketRef.current.on("connect", async () => {
        socketRef.current.emit("new-user-add", customerId);
      });

      socketRef.current.on("connect_error", (err) => {
        console.error("Socket connection error:", err.message);
      });
    }
  };

  const handleQuerySourceToDoAction = async () => {
    let source = recallQuerySource || searchParams.get("source");
    const partnerLeadDraft = getPartnerLeadDraft();

    if (!source && partnerLeadDraft) {
      source = "partner_form_submit";
    }

    if (!source) return;
    if (!customerAuthData?.customerId) {
      if (source === "partner_form_submit" && partnerLeadDraft) {
        const previewMessage = buildPartnerLeadMessage(partnerLeadDraft);
        setAllMessages([
          {
            _id: "partner-preview",
            message: previewMessage,
            type: "component",
            senderId: "user",
            clientId: "user",
            createdAt: new Date(),
          },
          {
            _id: "partner-preview-login",
            message:
              "Please enter your WhatsApp number to submit this partner request.",
            sender: "system",
            createdAt: new Date(),
          },
        ]);
        setCurrentStep("phone-entry");
        setRecallQuerySource("partner_form_submit");
        return;
      }

      if (source === "cart_summary") {
        setCurrentStep("without-login-cart-summary");
      }
      if (source === "direct_buy" && typeof window !== "undefined") {
        const STORAGE_KEY = "webOrderItemData";
        const raw =
          sessionStorage.getItem(STORAGE_KEY) ||
          localStorage.getItem(STORAGE_KEY);

        if (!raw) return;

        const data = JSON.parse(raw);

        // basic validation
        if (!data?.slug && !data?.productId) return;
        let totalSummary = null;
        const response = await getCatalogueProductsTotalAmountApi({
          products: [data],
          customerId: null,
          deliveryAddress: null,
        });

        if (response?.message === "success") {
          totalSummary = response.data;
        } else {
          // If API call succeeds but business logic fails, reset summary.
          totalSummary = null;
        }

        let messageContent = `
      <div class="flex flex-col gap-3 
        bg-gray-50 dark:bg-gray-700
        border border-gray-200 dark:border-gray-600
        rounded-lg p-4 text-sm 
        text-gray-700 dark:text-gray-200 max-w-sm">
        <div class="flex items-center justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
          <div class="flex items-center gap-2">
            <h3 class="font-semibold text-[var(--primary-color)] dark:text-[var(--primary-color-dark)]">
              Your Cart
            </h3>
          </div>
        </div>
      `;

        // Add each cart item to the message
        [data].forEach((item, index) => {
          let originalUnit = 0;
          let discountUnit = 0;
          let finalUnit = 0;
          const qty = item?.itemType === "product" ? item?.quantity || 1 : 1;

          if (item?.itemType === "product") {
            let variant = item.selectedVariant;
            if (!variant && item.variants?.length > 0)
              variant = item.variants[0];
            if (!variant)
              variant = {
                basePrice: item.pricing?.basePrice || 0,
                salePrice: item.pricing?.salePrice,
              };

            const undiscPreTax = variant.basePrice || 0;
            const discPreTax = variant.salePrice || undiscPreTax;
            const taxMult = item.pricing?.taxApplicable
              ? 1 + (item.pricing?.taxRate || 0) / 100
              : 1;

            originalUnit = undiscPreTax * taxMult;
            finalUnit = discPreTax * taxMult;
            discountUnit = originalUnit - finalUnit;
          } else {
            // Service
            let pkg = item?.selectedPackage || item?.packages?.[0];
            if (!pkg) pkg = { price: 0, discountPercentage: 0 };

            const preTax = pkg.price || 0;
            const taxMult = item.taxApplicable
              ? 1 + (item.taxRate || 0) / 100
              : 1;

            originalUnit = preTax * taxMult;
            const discPercent = pkg.discountPercentage || 0;
            finalUnit = originalUnit * (1 - discPercent / 100);
            discountUnit = originalUnit - finalUnit;
          }

          const originalTotal = originalUnit * qty;
          const discountTotal = discountUnit * qty;
          const finalTotal = finalUnit * qty;

          // Handle different media types (video, image, or placeholder)
          let mediaContent = "";
          if (item?.images?.[0]) {
            mediaContent = `<img src="${item?.images[0]}" alt="${item?.name}" class="w-10 h-10 object-cover rounded" />`;
          } else if (item?.video) {
            mediaContent = `
        <video 
          src="${item?.video}" 
          class="w-10 h-10 object-cover rounded" 
          controls 
          muted 
          style="object-fit: cover;"
        ></video>
      `;
          } else {
            mediaContent = `
        <div class="w-10 h-10 bg-gray-200 dark:bg-gray-600 rounded flex items-center justify-center">
          <span class="text-gray-500 dark:text-gray-400 text-xs">No Image</span>
        </div>
      `;
          }

          messageContent += `
      <div class="flex items-start gap-3 ${index > 0 ? "pt-2" : ""}">
        ${mediaContent}
        <div class="flex-1">
          <h4 class="font-medium">${item?.name}</h4>
          ${
            item?.itemType === "product" && item?.selectedVariant
              ? `<p class="text-xs text-gray-500 dark:text-gray-400">Variant: ${item?.selectedVariant.name}</p>`
              : ""
          }
          ${
            item?.itemType === "service" && item?.selectedPackage
              ? `<p class="text-xs text-gray-500 dark:text-gray-400">Package: ${item?.selectedPackage.name}</p>`
              : ""
          }
          <div class="flex justify-between items-start mt-1">
            <span class="text-xs text-gray-500 dark:text-gray-400">Qty: ${qty}</span>
            <div class="flex flex-wrap gap-1 text-right">
              ${
                discountTotal > 0
                  ? `<div class="text-xs text-gray-500 dark:text-gray-400 line-through">${formatToINR(
                      originalTotal.toFixed(2)
                    )}</div>`
                  : ""
              }
              <div class="text-xs font-medium">${formatToINR(
                finalTotal.toFixed(2)
              )}</div>
            </div>
          </div>
        </div>
      </div>
    `;
        });
        messageContent += `
     <div class="border-t border-gray-200 dark:border-gray-600 pt-3 mt-2">
       <div class="space-y-1">
         <div class="flex justify-between items-center">
           <span>Subtotal:</span>
           <span>${formatToINR(totalSummary?.subtotal)}</span>
         </div>
         ${
           totalSummary?.totalDiscount > 0
             ? `
         <div class="flex justify-between items-center text-green-500 dark:text-green-400">
           <span>Discount:</span>
           <span>-${formatToINR(totalSummary?.totalDiscount)}</span>
         </div>
         `
             : ""
         }
         ${
           totalSummary?.isShippingAvailable && !totalSummary?.shippingIssues
             ? `
         <div class="flex justify-between items-center">
           <span>Shipping Cost:</span>
           ${
             totalSummary?.shippingCost == 0
               ? `
             <span class="text-green-500 dark:text-green-400">Free Shipping</span>
             `
               : `<span>${formatToINR(totalSummary?.shippingCost)}</span>`
           }
         </div>
         `
             : ""
         }
         <div class="flex justify-between items-center font-medium border-t border-gray-200 dark:border-gray-600 pt-2">
           <span>Total:</span>
           <span>${formatToINR(totalSummary?.total)}</span>
         </div>
       </div>
     </div>
   </div>
 `;

        const newMessage = {
          _id: "id-1",
          message: messageContent,
          type: "component",
          senderId: "user",
          clientId: "user",
          createdAt: new Date(),
        };

        let message2 = `
         <div class="flex flex-col gap-3 
        bg-white dark:bg-gray-700
        border border-gray-200 dark:border-gray-600
        rounded-xl p-4 px-6 text-sm 
        text-gray-700 dark:text-gray-200">
            <h3 class="text-green-600 font-semibold text-[var(--primary-color)] dark:text-[var(--primary-color-dark)]">
              Your order is ready to be processed
            </h3>
        </div>
        `;

        const newMessage2 = {
          _id: "id-1",
          message: message2,
          type: "component",
          senderId: "system",
          clientId: "user",
          createdAt: new Date(),
        };
        setAllMessages((prev) => {
          return [
            newMessage,
            newMessage2,
            {
              _id: "1",
              message: "Please enter your WhatsApp number to log in",
              sender: "system",
              createdAt: new Date(),
            },
          ];
        });
      }

      if (
        source === "product_details_request" &&
        typeof window !== "undefined"
      ) {
        let message1 = `
        <div class="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg class="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <div class="flex-1">
              <p class="text-blue-800 dark:text-blue-200 font-medium text-sm">
                Login Required
              </p>
              <p class="text-blue-600 dark:text-blue-400 text-xs mt-1">
                Your product inquiry is ready to be sent. Please log in to complete the process.
              </p>
            </div>
          </div>
        </div>
      `;

        const newMessage1 = {
          _id: "id-1",
          message: message1,
          type: "component",
          senderId: "system",
          clientId: "user",
          createdAt: new Date(),
        };
        setAllMessages((prev) => {
          return [
            newMessage1,
            {
              _id: "1",
              message: "Please enter your WhatsApp number to log in",
              sender: "system",
              createdAt: new Date(),
            },
          ];
        });
      }
      setRecallQuerySource(source);
      return;
    }
    try {
      if (source === "partner_form_submit" && partnerLeadDraft) {
        const messageContent = buildPartnerLeadMessage(partnerLeadDraft);
        await handleSendMessage("component", messageContent);
        removePartnerLeadDraft();
        setCurrentStep("chat-active");

        const params = new URLSearchParams(searchParams);
        params.delete("chat");
        params.delete("source");
        router.replace(`${pathname}?${params.toString()}`);
      } else if (source === "send_enquiry_request" && typeof window !== "undefined") {
        try {
          const STORAGE_KEY = "webOrderSendEnquiryRequestItemData";
          const STORAGE_KEY2 = "webOrderSendEnquiryRequestItemWithPriceData";
          const raw =
            sessionStorage.getItem(STORAGE_KEY) ||
            localStorage.getItem(STORAGE_KEY) ||
            sessionStorage.getItem(STORAGE_KEY2) ||
            localStorage.getItem(STORAGE_KEY2);

          if (!raw) return;

          const data = JSON.parse(raw);

          // basic validation
          if (!data?.slug && !data?.productId) return;

          // perform request
          // sendEnquiryRequest(data, "Product");

          // clear after use to prevent duplicate sends
          // sessionStorage.removeItem(STORAGE_KEY);
          // localStorage.removeItem(STORAGE_KEY);
          // Remove chat and source but keep others
          setCurrentStep("send-enquiry-request");

          const params = new URLSearchParams(searchParams);
          params.delete("chat");
          params.delete("source");

          router.replace(`${pathname}?${params.toString()}`, undefined, {
            shallow: true,
          });
        } catch (e) {
          console.error(e);
          // optional: toast parse/submit error
          // sessionStorage.removeItem(STORAGE_KEY);
          // localStorage.removeItem(STORAGE_KEY);
        }
      } else if (source === "direct_buy" && typeof window !== "undefined") {
        try {
          const STORAGE_KEY = "webOrderItemData";
          const raw =
            sessionStorage.getItem(STORAGE_KEY) ||
            localStorage.getItem(STORAGE_KEY);

          if (!raw) return;

          const data = JSON.parse(raw);

          // basic validation
          if (!data?.slug && !data?.productId) return;

          // perform request
          // handleCreateOrder([data]);
          setCurrentStep("direct-buy");

          // clear after use to prevent duplicate sends
          // sessionStorage.removeItem(STORAGE_KEY);
          // localStorage.removeItem(STORAGE_KEY);
          // Remove chat and source but keep others
          const params = new URLSearchParams(searchParams);
          params.delete("chat");
          params.delete("source");

          router.replace(`${pathname}?${params.toString()}`);
        } catch (e) {
          console.error(e);
          // optional: toast parse/submit error
          sessionStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(STORAGE_KEY);
        }
      } else if (source === "cart_summary" && typeof window !== "undefined") {
        try {
          setTopicSelectionDefaultView("cartSummary");
          setCurrentStep("topic-selection");
          // Remove chat and source but keep others
          const params = new URLSearchParams(searchParams);
          params.delete("chat");
          params.delete("source");

          router.replace(`${pathname}?${params.toString()}`);
        } catch (e) {
          console.error(e);
          // optional: toast parse/submit error
          sessionStorage.removeItem(STORAGE_KEY);
          localStorage.removeItem(STORAGE_KEY);
        }
      } else if (
        source === "product_details_request" &&
        typeof window !== "undefined"
      ) {
        const STORAGE_KEY = "webProductDetailsRequest";
        const raw =
          sessionStorage.getItem(STORAGE_KEY) ||
          localStorage.getItem(STORAGE_KEY);

        if (!raw) return;

        const data = JSON.parse(raw);

        // basic validation
        if (!data?.slug && !data?.productId) return;

        let messageContent = `
          <div class="flex flex-col gap-3 
            bg-gray-50 dark:bg-gray-700
            border border-gray-200 dark:border-gray-600
            rounded-lg p-4 text-sm 
            text-gray-700 dark:text-gray-200 max-w-sm">
            <div class="flex items-center justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
              <div class="flex items-center gap-2">
                <h3 class="font-semibold text-blue-600 dark:text-blue-400">
                  Product Details Request
                </h3>
              </div>
            </div>
          `;

        // Add product information
        if (data) {
          // Handle different media types (video, image, or placeholder)
          let mediaContent = "";
          if (data?.images?.[0]) {
            mediaContent = `<img src="${data.images[0]}" alt="${data.name}" class="w-16 h-16 object-cover rounded-lg" />`;
          } else if (data?.video) {
            mediaContent = `
              <video 
                src="${data.video}" 
                class="w-16 h-16 object-cover rounded-lg" 
                muted 
                style="object-fit: cover;"
              ></video>
            `;
          } else {
            mediaContent = `
              <div class="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
                <span class="text-gray-500 dark:text-gray-400 text-xs">No Image</span>
              </div>
            `;
          }

          messageContent += `
            <div class="flex items-start gap-3">
              ${mediaContent}
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 dark:text-white mb-1">${
                  data.name || "No Name"
                }</h4>
                ${
                  data.categoryId?.name
                    ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-1">Category: ${data.categoryId.name}</p>`
                    : ""
                }
                ${
                  data.description
                    ? `<p class="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">${data.description}</p>`
                    : ""
                }
              </div>
            </div>
          `;

          // Add tags/features if available
          if (data?.tags && data?.tags?.length > 0) {
            messageContent += `
              <div class="mt-2">
                <p class="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Features:</p>
                <div class="flex flex-wrap gap-1">
                  ${data.tags
                    .map(
                      (tag) =>
                        `<span class="text-xs bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">${tag}</span>`
                    )
                    .join("")}
                </div>
              </div>
            `;
          }
        }

        messageContent += `</div>`; // Close the main div

        handleSendMessage("component", messageContent);
        setCurrentStep("chat-active");
      } else if (
        source === "travelEnquiryRequest" &&
        typeof window !== "undefined"
      ) {
        const STORAGE_KEY = "webProductDetailsRequest";
        const raw =
          sessionStorage.getItem(STORAGE_KEY) ||
          localStorage.getItem(STORAGE_KEY);

        if (!raw) return;

        const enquiryData = JSON.parse(raw);

        // Basic validation
        if (!enquiryData?._id) return;

        let messageContent = `
    <div class="flex flex-col gap-3 
      bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-700 dark:to-gray-800
      border border-blue-200 dark:border-gray-600
      rounded-lg p-4 text-sm 
      text-gray-700 dark:text-gray-200 max-w-sm">
  `;

        // Handle media (images array or single image)
        let mediaContent = "";
        if (enquiryData?.images?.[0]) {
          // If images is an array, use the first image
          mediaContent = `<img src="${enquiryData.images[0]}" alt="${enquiryData.name}" class="w-16 h-16 object-cover rounded-lg" />`;
        } else if (enquiryData?.image) {
          // If single image field exists
          mediaContent = `<img src="${enquiryData.image}" alt="${enquiryData.name}" class="w-16 h-16 object-cover rounded-lg" />`;
        } else {
          // No image available
          mediaContent = `
      <div class="w-16 h-16 bg-gray-200 dark:bg-gray-600 rounded-lg flex items-center justify-center">
        <span class="text-gray-500 dark:text-gray-400 text-xs">No Image</span>
      </div>
    `;
        }

        // Header with Image and Title
        messageContent += `
    <div class="flex items-start gap-3 border-b border-blue-200 dark:border-gray-600 pb-3">
      ${mediaContent}
      
      <div class="flex-1">
        <div class="flex items-center gap-2 mb-1">
          <div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
            <svg class="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 class="font-semibold text-blue-600 dark:text-blue-400 text-base">
            ${enquiryData.name}
          </h3>
        </div>
        
        ${
          enquiryData.category
            ? `
        <div class="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
          </svg>
          <span>${enquiryData.category}</span>
        </div>
        `
            : ""
        }
      </div>
    </div>
  `;

        // Add service details
        messageContent += `
    <div class="space-y-2">
      ${
        enquiryData.selectedDate
          ? `
      <div class="flex justify-between">
        <span class="font-medium text-gray-600 dark:text-gray-300">Selected Date:</span>
        <span>${new Date(enquiryData.selectedDate).toLocaleDateString()}</span>
      </div>
      `
          : ""
      }
      
      ${
        enquiryData.passengerCount
          ? `
      <div class="flex justify-between">
        <span class="font-medium text-gray-600 dark:text-gray-300">Passengers:</span>
        <span>${enquiryData.passengerCount}</span>
      </div>
      `
          : ""
      }
      
      ${
        enquiryData.duration
          ? `
      <div class="flex justify-between">
        <span class="font-medium text-gray-600 dark:text-gray-300">Duration:</span>
        <span>${enquiryData.duration}</span>
      </div>
      `
          : ""
      }
      
      ${
        enquiryData.location
          ? `
      <div class="flex justify-between">
        <span class="font-medium text-gray-600 dark:text-gray-300">Location:</span>
        <span>${enquiryData.location}</span>
      </div>
      `
          : ""
      }
      
      ${
        enquiryData.deliveryType
          ? `
      <div class="flex justify-between">
        <span class="font-medium text-gray-600 dark:text-gray-300">Delivery Type:</span>
        <span>${enquiryData.deliveryType}</span>
      </div>
      `
          : ""
      }
      
      <!-- Price Section -->
      <div class="border-t border-blue-200 dark:border-gray-600 pt-2 mt-2">
        ${
          enquiryData.discount > 0
            ? `
        <div class="flex justify-between items-center mb-1">
          <span class="font-medium text-gray-600 dark:text-gray-300">Original Price:</span>
          <span class="text-gray-500 line-through">${enquiryData.totalPriceWithoutDiscount}</span>
        </div>
        <div class="flex justify-between items-center mb-1">
          <span class="font-medium text-gray-600 dark:text-gray-300">Discount:</span>
          <span class="text-orange-600 dark:text-orange-400 font-semibold">${enquiryData.discount}% OFF</span>
        </div>
        `
            : ""
        }
        
        <div class="flex justify-between items-center">
          <span class="font-medium text-gray-600 dark:text-gray-300">Total Amount:</span>
          <span class="text-green-600 dark:text-green-400 font-semibold text-lg">${
            enquiryData.price
          }</span>
        </div>
      </div>
  `;

        // Add variant inclusions if available
        if (
          enquiryData.variant?.inclusions &&
          enquiryData.variant.inclusions.length > 0
        ) {
          messageContent += `
      <div class="border-t border-blue-200 dark:border-gray-600 pt-2 mt-2">
        <div class="font-medium text-gray-600 dark:text-gray-300 mb-1">Package Includes:</div>
        <ul class="text-xs space-y-1">
          ${enquiryData.variant.inclusions
            .map(
              (inclusion) =>
                `<li class="flex items-start gap-1">
              <span class="text-green-500 mt-0.5">•</span>
              <span>${inclusion}</span>
            </li>`
            )
            .join("")}
        </ul>
      </div>
    `;
        }

        messageContent += `
      <div class="flex justify-between border-t border-blue-200 dark:border-gray-600 pt-2 mt-2">
        <span class="font-medium text-gray-600 dark:text-gray-300">Status:</span>
        <span class="text-green-600 dark:text-green-400 font-semibold">New Booking Request</span>
      </div>
    </div>
  `;

        messageContent += `</div>`; // Close the main div

        handleSendMessage("component", messageContent);
        setCurrentStep("chat-active");

        // Clear the enquiry data after sending
        localStorage.removeItem("webProductDetailsRequest");
        sessionStorage.removeItem("webProductDetailsRequest");
      } else if (
        source === "course_offline_request" &&
        typeof window !== "undefined"
      ) {
        const STORAGE_KEY = "webProductDetailsRequest";
        const raw =
          sessionStorage.getItem(STORAGE_KEY) ||
          localStorage.getItem(STORAGE_KEY);

        if (!raw) return;

        const data = JSON.parse(raw);

        // basic validation
        if (!data?._id && !data?.title) return;

        let messageContent = `
    <div class="flex flex-col gap-3 
      bg-gray-50 dark:bg-gray-700
      border border-gray-200 dark:border-gray-600
      rounded-lg p-4 text-sm 
      text-gray-700 dark:text-gray-200 max-w-sm">
      <div class="flex items-center justify-between border-b border-gray-200 dark:border-gray-600 pb-2">
        <div class="flex items-center gap-2">
          <h3 class="font-semibold text-green-600 dark:text-green-400">
            Course Enquiry
          </h3>
        </div>
      </div>
  `;

        // Add course information
        if (data) {
          // Handle course image or placeholder
          let mediaContent = "";
          const courseImage =
            data.image || data.thumbnailS3Key || data.media?.[0]?.url;

          if (courseImage) {
            mediaContent = `<img src="${courseImage}" alt="${data.title}" class="w-16 h-16 object-cover rounded-lg" />`;
          } else {
            mediaContent = `
        <div class="w-16 h-16 bg-gradient-to-br from-green-500 to-green-700 rounded-lg flex items-center justify-center">
          <span class="text-white text-xs font-bold">Course</span>
        </div>
      `;
          }

          messageContent += `
      <div class="flex items-start gap-3">
        ${mediaContent}
        <div class="flex-1">
          <h4 class="font-medium text-gray-900 dark:text-white mb-1">${
            data.title || "No Title"
          }</h4>
          ${
            data.category?.name || data.category
              ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-1">Category: ${
                  data.category?.name || data.category
                }</p>`
              : ""
          }
          ${
            data.type
              ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-1">Type: ${data.type}</p>`
              : ""
          }
          ${
            data.metadata?.difficulty
              ? `<p class="text-xs text-gray-500 dark:text-gray-400 mb-1">Level: ${data.metadata.difficulty}</p>`
              : ""
          }
          ${
            data.description
              ? `<p class="text-xs text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">${data.description}</p>`
              : ""
          }
        </div>
      </div>
    `;

          // Add pricing information if available
          const price = data.subscriptionPlans?.[0]?.price;
          if (price !== undefined && price !== null) {
            messageContent += `
        <div class="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
          <p class="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Pricing:</p>
          <div class="flex items-center gap-2">
            <span class="text-sm font-bold text-green-600 dark:text-green-400">
              ${price === 0 ? "Free" : `₹${price}`}
            </span>
            ${
              data.subscriptionPlans?.[0]?.discount?.value
                ? `<span class="text-xs line-through text-gray-500">₹${(
                    price /
                    (1 - data.subscriptionPlans[0].discount.value / 100)
                  ).toFixed(2)}</span>`
                : ""
            }
          </div>
        </div>
      `;
          }

          // Add course features if available
          if (data?.features && data?.features?.length > 0) {
            messageContent += `
        <div class="mt-2">
          <p class="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Course Features:</p>
          <div class="flex flex-wrap gap-1">
            ${data.features
              .slice(0, 4) // Limit to 4 features
              .map(
                (feature) =>
                  `<span class="text-xs bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">${feature}</span>`
              )
              .join("")}
            ${
              data.features.length > 4
                ? `<span class="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-1 rounded">+${
                    data.features.length - 4
                  } more</span>`
                : ""
            }
          </div>
        </div>
      `;
          }

          // Add duration and students info if available
          const duration = data.metadata?.totalDuration;
          const students = data.subscribersCount;

          if (duration || students) {
            messageContent += `
        <div class="mt-2 pt-2 border-t border-gray-200 dark:border-gray-600">
          <div class="flex items-center justify-between text-xs text-gray-600 dark:text-gray-400">
            ${duration ? `<span>⏱️ ${duration} hours</span>` : ""}
            ${students ? `<span>👥 ${students} students</span>` : ""}
          </div>
        </div>
      `;
          }
        }

        messageContent += `</div>`; // Close the main div

        handleSendMessage("component", messageContent);
        setCurrentStep("chat-active");
      }
    } catch (error) {
      console.error(error);
    } finally {
      setRecallQuerySource(null);
    }
  };

  useEffect(() => {
    handleQuerySourceToDoAction();
  }, [source, customerAuthData]);

  const handleCodeSubmit = async () => {
    if (!verificationCode.trim()) return;

    try {
      const response = await websiteChatWidgetVerifyPhoneNumberOtpApi({
        phoneNumber: phoneNumber,
        countryCode: countryCode,
        otp: verificationCode,
        subdomain: window.location.hostname,
      });

      if (
        response?.message == "success" &&
        response?.customerId &&
        response?.token &&
        response?.customerData
      ) {
        const sessionData = {
          customerId: response.customerId,
          phoneNumber: phoneNumber,
          countryCode: countryCode,
          hostname: window.location.hostname,
          expiration: 240 * 60 * 60 * 1000,
          ...response?.customerData,
        };
        setCustomerAuthData(sessionData);
        storeVerifiedSession(sessionData);

        if (typeof window !== "undefined" && response?.token) {
          setCustomerToken(response.token);
        }

        setPhoneNumber(phoneNumber);
        if (recallQuerySource) {
          handleQuerySourceToDoAction();
        } else {
          if (widgetData?.settings?.topics?.length > 0) {
            setCurrentStep("topic-selection");
          } else {
            setCurrentStep("chat-active");
          }
        }
        // setCurrentStep("chat-active");
        addMessage(
          "We have established your WhatsApp communication. Please continue chat.",
          "user"
        );
        handleConnectSocket(response.customerId);
        // addWelcomeBackMessage(phoneNumber);
      } else {
        addMessage("Invalid verification code. Please try again.", "system");
        return;
      }
    } catch (error) {
      console.error("Error verifying OTP:", error);
      addMessage("Failed to verify OTP. Please try again.", "system");
      return;
    } finally {
      setVerificationCode("");
      checkLoginOrNot?.();
    }
  };

  const handleCancelOrder = async (order) => {
    try {
      if (order?.userCancellationRequests?.length > 0) {
        setSnackbar({
          open: true,
          message:
            "You have already submitted a cancellation request for this order.",
          severity: "error",
        });
        return;
      }
      // const response = await websiteChatWidgetCancelOrderApi({
      const response = await websiteChatWidgetCancelOrderRequestApi({
        mode: order.mode,
        orderId: order?._id,
        customerId: customerAuthData?.customerId,
      });

      if (response?.message == "success") {
        setOrders([]);
        setOrders(response.data);

        const quickReplyOld = `
          <div class="flex items-start gap-3 
            bg-gray-50 dark:bg-gray-700
            border border-gray-200 dark:border-gray-600
            rounded-lg p-4 text-sm 
            text-gray-700 dark:text-gray-200 
            shadow-sm">

            <div class="text-red-600 dark:text-red-400 text-lg">❌</div>
            <div class="flex flex-col">
              <span class="font-semibold text-red-600 dark:text-red-400">
                Order Cancelled
              </span>
              <span>
                Your order <strong>#${
                  order?.orderId || "N/A"
                }</strong> has been successfully cancelled.
              </span>
            </div>
          </div>
        `;

        const quickReply = `
<div class="flex items-start gap-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 text-sm text-amber-800 dark:text-amber-200 shadow-sm">
  <div class="text-amber-600 dark:text-amber-400 text-lg flex-shrink-0">⚠️</div>
  <div class="flex flex-col">
    <span class="font-semibold text-amber-700 dark:text-amber-300 mb-1">Cancellation Request Submitted</span>
    <span class="mb-2 text-amber-700 dark:text-amber-300">Your cancellation request for order <strong class="text-amber-800 dark:text-amber-200">#${
      order?.orderId || "N/A"
    }</strong> has been submitted successfully.</span>
    <div class="text-xs text-amber-600 dark:text-amber-400 space-y-1">
      <div class="flex justify-between">
        <span>Status:</span>
        <span class="font-medium">Pending Approval</span>
      </div>
      <div class="flex justify-between">
        <span>Submitted:</span>
        <span>${new Date().toLocaleDateString()}</span>
      </div>
    </div>
  </div>
</div>
      `;

        setTimeout(() => {
          handleQuickReply(quickReply);
        }, 1000);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleSendMessage = async (
    type = "text",
    content,
    caption,
    contentType
  ) => {
    try {
      const values = {
        senderId: customerAuthData?.customerId,
        message: content,
        type: type,
        caption: caption || "",
        contentType: contentType || "",
        customerId: customerAuthData?.customerId,
      };
      const response = await websiteChatWidgetSendMessageApi(values);
      if (response?.message !== "success") {
        return setSnackbar({
          open: true,
          message: response.message || "Error sending message.",
          severity: "error",
        });
      }
      if (response?.newMessage) {
        setAllMessages((prev) => {
          if (prev.some((msg) => msg._id === response.newMessage._id))
            return prev;
          return [...prev, response.newMessage];
        });

        // Scroll to bottom after sending
        setTimeout(() => {
          if (scrollAreaRef.current) {
            scrollAreaRef.current.scrollTop =
              scrollAreaRef.current.scrollHeight;
          }
        }, 100);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  const handleQuickReply = async (
    messageContent,
    messageType = "component",
    contentType = "",
  ) => {
    try {
      setIsTyping(true);

      // Send the message
      if (messageContent) {
        const values = {
          senderId: customerAuthData?.customerId,
          message: messageContent,
          type: messageType || "component",
          caption: "",
          contentType: contentType || "",
          customerId: customerAuthData?.customerId,
        };
        const response = await websiteChatWidgetSendMessageQuickReplyApi(
          values
        );
        if (response?.newMessage) {
          setAllMessages((prevMessages) => [
            ...prevMessages,
            response.newMessage,
          ]);
          setTimeout(() => {
            if (scrollAreaRef.current) {
              scrollAreaRef.current.scrollTop =
                scrollAreaRef.current.scrollHeight;
            }
          }, 100);
        }
      }
    } catch (error) {
      console.error("Error handling quick reply:", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleTopicSelect = async (
    messageContent,
    messageType = "component",
    caption = "",
    contentType = "",
  ) => {
    try {
      // Send the message
      if (messageContent) {
        handleSendMessage(
          messageType || "component",
          messageContent,
          caption,
          contentType,
        );
      }

      setCurrentStep("chat-active");
    } catch (error) {
      console.error("Error handling topic selection:", error);
    }
  };

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = socket;
    }

    const handleIncomingMessage = (message) => {
      if (
        message?.clientId &&
        message.clientId !== customerAuthData.customerId // customerId from state/session
      ) {
        return; // ignore if not for this customer
      }
      setAllMessages((prevMessages) => [...prevMessages, message]);
      setTimeout(() => {
        if (scrollAreaRef.current) {
          scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
        }
      }, 100);
    };

    socketRef.current.off(
      "get-website-chat-widget-message",
      handleIncomingMessage
    );
    socketRef.current.on(
      "get-website-chat-widget-message",
      handleIncomingMessage
    );

    return () => {
      socketRef.current.off(
        "get-website-chat-widget-message",
        handleIncomingMessage
      );
    };
  }, [customerAuthData?.customerId, scrollAreaRef.current]);

  const mergeCartsLogic = (guestCart, userCart) => {
    const merged = [...userCart];

    guestCart.forEach((guestItem) => {
      const existingIndex = merged.findIndex(
        (userItem) =>
          userItem._id === guestItem._id &&
          JSON.stringify(userItem.selectedVariant) ===
            JSON.stringify(guestItem.selectedVariant) &&
          JSON.stringify(userItem.selectedPackage) ===
            JSON.stringify(guestItem.selectedPackage)
      );

      if (existingIndex >= 0) {
        // Item exists, update quantity
        merged[existingIndex].quantity += guestItem.quantity;
      } else {
        // New item, add to cart
        merged.push(guestItem);
      }
    });

    return merged;
  };

  useEffect(() => {
    const mergeCartsOnLogin = async () => {
      if (!customerAuthData?.customerId) return;

      try {
        // Get guest cart from localStorage
        const guestCart = JSON.parse(localStorage.getItem("webCart") || "[]");

        if (guestCart.length === 0) return; // No guest cart to merge

        // Get user's current cart from API
        const userCartResponse = await getChatWidgetSideCartApi({
          customerId: customerAuthData.customerId,
        });
        const userCart = userCartResponse?.data || [];

        // Merge carts
        const mergedCart = mergeCartsLogic(guestCart, userCart);

        // Save merged cart to database
        const saveResponse = await websiteCartSaveMergedCartApi({
          customerId: customerAuthData.customerId,
          cart: mergedCart,
        });

        if (saveResponse?.message === "success") {
          // Clear guest cart after successful merge
          localStorage.removeItem("webCart");
          localStorage.setItem(
            "webCartTotalCount",
            JSON.stringify(saveResponse?.data?.length || 0)
          );
        }
      } catch (error) {
        console.error("Error merging carts:", error);
      }
    };

    mergeCartsOnLogin();
  }, [customerAuthData?.customerId]);

  const goBack = () => {
    if (currentStep === "without-login-cart-summary" && !customerAuthData) {
      setCurrentStep("initial");
    } else {
      setCurrentStep("topic-selection");
    }
  };

  const getPaymentIntegrationData = useCallback(async () => {
    if (!customerAuthData?.customerId) return;
    if (!widgetData?.settings?.payment?.selectedGatewayId) return;
    try {
      const response = await getPaymentIntegrationDataInChatWidgetApi({
        gatewayId: widgetData?.settings?.payment?.selectedGatewayId,
        customerId: customerAuthData.customerId,
        subdomain: window.location.hostname,
      });
      if (response?.message === "success" && response?.data) {
        setPaymentIntegrationData(response?.data);
      }
    } catch (error) {
      console.error("Error getting payment integration data:", error);
    }
  }, [customerAuthData?.customerId, widgetData]);

  useEffect(() => {
    getPaymentIntegrationData();
  }, [getPaymentIntegrationData]);

  if (currentStep === "without-login-cart-summary") {
    return (
      <div className="new-chat-tab">
        <div className="chat-messages">
          <WithoutLoginCartSummary
            goBack={goBack}
            setAllMessages={setAllMessages}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="new-chat-tab">
      <div className="chat-messages">
        <div
          className="flex-grow overflow-y-auto px-2 pt-2"
          ref={scrollAreaRef}
        >
          <MessageBubble allMessages={allMessages} />
        </div>

        {/* <ListMessages allMessages={allMessages} /> */}
        {isTyping && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      <div
        className="chat-input-area overflow-y-auto"
        style={{ "--primary-color": primaryColor }}
      >
        {currentStep === "initial" || currentStep === "phone-entry" ? (
          <div className="phone-input-container">
            <CountryCodeSelector
              countryCode={countryCode}
              onChange={setCountryCode}
            />
            <input
              autoFocus
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter phone number"
              className="phone-input"
              onKeyPress={(e) => e.key === "Enter" && handlePhoneSubmit()}
            />
            <button
              className="send-button"
              onClick={handlePhoneSubmit}
              disabled={!phoneNumber.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        ) : currentStep === "code-verification" ? (
          <div className="code-input-container">
            <input
              type="text"
              autoFocus
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Enter verification code"
              className="code-input"
              onKeyPress={(e) => e.key === "Enter" && handleCodeSubmit()}
            />
            <button
              className="send-button"
              onClick={handleCodeSubmit}
              disabled={!verificationCode.trim()}
            >
              <Send size={18} />
            </button>
          </div>
        ) : currentStep === "topic-selection" ? (
          <TopicSelector
            customerAuthData={customerAuthData}
            widgetData={widgetData}
            onTopicSelect={handleTopicSelect}
            simulateTyping={simulateTyping}
            addMessage={addMessage}
            onClose={() => setCurrentStep("chat-active")}
            handleQuickReply={handleQuickReply}
            defaultView={topicSelectionDefaultView}
            viewMode={viewMode}
            paymentIntegrationData={paymentIntegrationData}
          />
        ) : currentStep === "direct-buy" ? (
          <DirectBuySummary
            customerAuthData={customerAuthData}
            widgetData={widgetData}
            onTopicSelect={handleTopicSelect}
            simulateTyping={simulateTyping}
            addMessage={addMessage}
            onClose={() => setCurrentStep("chat-active")}
            handleQuickReply={handleQuickReply}
            defaultView={topicSelectionDefaultView}
            paymentIntegrationData={paymentIntegrationData}
          />
        ) : currentStep === "send-enquiry-request" ? (
          <SendEnquiryRequestSummary
            customerAuthData={customerAuthData}
            widgetData={widgetData}
            onTopicSelect={handleTopicSelect}
            simulateTyping={simulateTyping}
            addMessage={addMessage}
            onClose={() => setCurrentStep("chat-active")}
            handleQuickReply={handleQuickReply}
            getDisplayDateLabel={getDisplayDateLabel}
            getActionCandidates={getActionCandidates}
            defaultView={topicSelectionDefaultView}
            onBack={() => setCurrentStep("chat-active")}
          />
        ) : (
          <>
            {orders?.length > 0 && paymentIntegrationData ? (
              <ChatWidgetPayment
                handleCancelOrder={handleCancelOrder}
                paymentIntegrationData={paymentIntegrationData}
                orders={orders}
                widgetData={widgetData}
                customerAuthData={customerAuthData}
                getWebsiteChatWidgetMessages={loadMessages}
                // getWebsiteChatWidgetMessages={getWebsiteChatWidgetMessages}
              />
            ) : (
              ""
            )}
            <div className="flex gap-2">
              {widgetData?.settings?.topics?.length > 0 ? (
                <button onClick={() => setCurrentStep("topic-selection")}>
                  <CiMenuKebab />
                </button>
              ) : null}
              <ChatInput
                handleSendMessage={handleSendMessage}
                primaryColor={primaryColor}
              />
            </div>
          </>
        )}
      </div>
      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </div>
  );
};

export default NewChatTab;
