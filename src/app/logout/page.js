"use client";
import { useEffect } from "react";

const Page = () => {
  const clearSession = async () => {
    localStorage.removeItem("chatSession");
    localStorage.removeItem("userAccessToken");
    localStorage.removeItem("chatWidgetOpened");
    document.cookie = "chatSession=; Max-Age=0; path=/";
  };
  useEffect(() => {
    clearSession();
    window.location.href = "/";
  }, []);
  return (
    <>
      <p>Logging out...</p>
    </>
  );
};

export default Page;
