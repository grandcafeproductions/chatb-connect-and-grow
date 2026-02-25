"use client";

import { businessProfileWebsiteVerifySessionOnServer } from "@/api/businessProfileWebsite/chatWidget/chatWidgetApi";
import { decryptData, encryptData } from "@/utils/cryptoJS/cryptoJs";
import { setCustomerToken } from "@/utils/tokenKey";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useCart } from "../businessProfileTemplate/context/v1CartContext";

export default function CurrentBusinessWatcher({ userName, pageDetails }) {
  const pathname = usePathname();
  const { setCustomerAuthData } = useCart();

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

  const checkSession = async (userId, accountTypeId) => {
    try {
      // console.log("checkSession called");
      const sessionEncrypted = localStorage.getItem("chatSession");
      if (!sessionEncrypted) return;
      const session = await decryptData(JSON.parse(sessionEncrypted));
      if (!session?.customerId) {
        return;
      }

      // console.log(`
      //   session.userId: ${session.userId}
      //   session.accountTypeId: ${session.accountTypeId}
      //   userId: ${userId}
      //   accountTypeId: ${accountTypeId}

      //   if its true no need to check: ${
      //     session.userId === userId && session.accountTypeId === accountTypeId
      //   }
      //           `);

      const expiresAt = new Date(session.expiresAt);
      const now = new Date();
      const bufferTime = 5 * 60 * 1000;
      const sessionDuration = 100 * 60 * 60 * 1000;

      const isValidTime =
        expiresAt > new Date(now.getTime() - bufferTime) &&
        now - new Date(session.expiresAt) < sessionDuration;

      if (!isValidTime) {
        return;
      }
      if (
        session.userId === userId &&
        session.accountTypeId === accountTypeId
      ) {
        return;
      }
      const response = await businessProfileWebsiteVerifySessionOnServer({
        customerId: session.customerId,
        phoneNumber: session.phoneNumber,
        countryCode: session.countryCode,
        userId: userId,
        accountTypeId: accountTypeId,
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
          // console.log("session updated");
        }
      }
    } catch (error) {
      console.error("Session check error:", error);
    }
  };

  useEffect(() => {
    checkSession(pageDetails?.userId, pageDetails?.accountTypeId);
  }, [pageDetails]);

  useEffect(() => {
    const onFocus = () => {
      if (document.visibilityState === "visible") {
        checkSession(pageDetails?.userId, pageDetails?.accountTypeId);
      }
    };

    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onFocus);

    return () => {
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onFocus);
    };
  }, [pathname]);
  return null;
}
