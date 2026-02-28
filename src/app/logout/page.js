"use client";
import { useEffect } from "react";
import { customerLogoutApi } from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { removeCustomerToken } from "@/utils/tokenKey";

const Page = () => {
  const clearSession = async () => {
    try {
      await customerLogoutApi({});
    } catch (error) {
      // Continue local logout even if server logout fails.
      console.error("Server logout failed:", error);
    } finally {
      localStorage.removeItem("chatSession");
      localStorage.removeItem("chatWidgetOpened");
      removeCustomerToken();
      document.cookie = "chatSession=; Max-Age=0; path=/";
      document.cookie = "chatSession=; Max-Age=0";
    }
  };
  useEffect(() => {
    clearSession();
    window.location.assign("/");
  }, []);
  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <span className="h-8 w-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
        <p className="text-sm text-muted-foreground">Logging out...</p>
      </div>
    </div>
  );
};

export default Page;
