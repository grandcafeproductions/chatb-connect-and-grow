// context/SnackbarContext.jsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";
import { snackbarBus } from "@/utils/snackbarBus";
import Toast from "@/components/ui/modal/toast";

const SnackbarContext = createContext();
export const useSnackbar = () => useContext(SnackbarContext);

export const SnackbarProvider = ({ children }) => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "info",
  });

  useEffect(() => {
    // Listen for snackbar events
    snackbarBus.subscribe((message, severity = "info") => {
      setSnackbar({ open: true, message, severity });
    });
  }, []);

  useEffect(() => {
    if (snackbar.open) {
      const timer = setTimeout(() => {
        setSnackbar((prev) => ({ ...prev, open: false, message: "" }));
      }, 3000); // ⏱ auto-close after 3s

      return () => clearTimeout(timer); // cleanup on unmount or re-render
    }
  }, [snackbar.open]);

  return (
    <SnackbarContext.Provider value={{}}>
      {children}
      <Toast snackbar={snackbar} setSnackbar={setSnackbar} />
    </SnackbarContext.Provider>
  );
};
