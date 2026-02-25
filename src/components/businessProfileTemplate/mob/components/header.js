"use client";
import { ArrowLeft, Search, Share } from "lucide-react";
import { useRouter } from "next/navigation";
import { safeBack } from "@/utils/navigation/navigation";
import { IoCallOutline } from "react-icons/io5";
import { useState } from "react";
import AlertModal from "@/components/ui/modal/alertModal";
import LocationSelector from "@/components/locationSelector/locationSelector";

const Header = ({
  logo,
  title,
  showBack = false,
  showSearch = false,
  showShare = false,
  baseUrl = "",
  showContact = false,
  showLocation = false,
  accountTypeId = null,
}) => {
  const router = useRouter();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const onBack = () => {
    safeBack(router, baseUrl);
  };

  const onSearch = () => {
    router.push(`${baseUrl}/search`);
  };

  const handleShare = async () => {
    // Get the current URL safely
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";

    const shareData = {
      title:
        typeof document !== "undefined" ? document.title : "Check this out",
      text: "Check out this page!",
      url: currentUrl,
    };

    try {
      // Mobile: Use Web Share API if available
      if (navigator.share) {
        await navigator.share(shareData);
      }
      // Desktop: Copy to clipboard
      else {
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(currentUrl);
          } else {
            // Fallback for older browsers
            const textArea = document.createElement("textarea");
            textArea.value = currentUrl;
            textArea.style.position = "fixed";
            textArea.style.left = "-9999px";
            textArea.style.top = "0";
            textArea.setAttribute("readonly", "");
            document.body.appendChild(textArea);
            textArea.select();
            textArea.setSelectionRange(0, 99999); // For mobile

            const successful = document.execCommand("copy");
            document.body.removeChild(textArea);
          }
        } catch (clipboardError) {
          console.error("Clipboard error:", clipboardError);
        }
      }
    } catch (error) {
      // Don't show error if user cancelled the share
      if (error.name !== "AbortError") {
        console.error("Error sharing:", error);

        // Fallback to clipboard
        try {
          if (navigator.clipboard) {
            await navigator.clipboard.writeText(currentUrl);
          }
        } catch (fallbackError) {
          console.error("Fallback failed:", fallbackError);
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-16 overflow-hidden flex flex-col justify-center shadow-sm">
      <div className="flex items-center justify-between gap-3 px-4">
        <div className="flex items-center space-x-3">
          {showBack ? (
            <button
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-700" />
            </button>
          ) : (
            <div className="flex items-center space-x-2">
              {logo && (
                <img
                  src={logo}
                  alt="logo"
                  className="h-14 w-auto object-contain"
                />
              )}
            </div>
          )}
          {title && (
            <h1 className="text-lg font-semibold text-gray-900 truncate">
              {title}
            </h1>
          )}
        </div>
        <div className="flex items-center gap-1">
          {" "}
          {/* Wrap buttons in a container */}
          {showContact ? (
            <>
              <button
                onClick={() => router.push(`${baseUrl}?contact-modal=open`)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <IoCallOutline className="h-5 w-5 text-gray-700" />
              </button>
            </>
          ) : (
            <>
              {showSearch && (
                <button
                  onClick={onSearch}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <Search className="h-5 w-5 text-gray-700" />
                </button>
              )}
            </>
          )}
          {showLocation && accountTypeId && (
            <LocationSelector accountTypeId={accountTypeId} />
          )}
          {showShare && (
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Share className="h-5 w-5 text-gray-700" />
            </button>
          )}
        </div>
      </div>
      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </header>
  );
};

export default Header;
