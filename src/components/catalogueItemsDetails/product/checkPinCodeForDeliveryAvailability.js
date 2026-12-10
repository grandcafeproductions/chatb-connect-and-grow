import { useState, useEffect, useCallback, useRef } from "react";
import AlertModal from "@/components/ui/modal/alertModal";
import { getCatalogueProductsTotalAmountApi } from "@/api/businessWebsite/chatWidget/chatWidgetApi";

const CheckPinCodeForDeliveryAvailability = ({ product }) => {
  if (!product?.shipping?.available) return null;
  if (product?.shipping?.shippingClassType == "local") return null;
  const [pincode, setPincode] = useState("");
  const [loading, setLoading] = useState(false);
  const [recentPincodes, setRecentPincodes] = useState([]);
  const [error, setError] = useState(null);
  const [totalSummary, setTotalSummary] = useState(null);
  const [deliveryError, setDeliveryError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null); // Separate state for success message

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  // Load recent pincodes from localStorage on mount
  useEffect(() => {
    const storedRecent = localStorage.getItem("recentDeliveryPincodes");
    if (storedRecent) {
      setRecentPincodes(JSON.parse(storedRecent));
    }
  }, []);

  // Memoize the function to check delivery issues
  const checkProductDeliveryIssue = useCallback(() => {
    if (!product?._id || !Array.isArray(totalSummary?.shippingIssues)) {
      return null;
    }

    const productIdStr = product._id.toString();
    for (const issue of totalSummary.shippingIssues) {
      if (issue?.productsIds?.includes(productIdStr)) {
        return (
          issue.message || "This product cannot be shipped to your address."
        );
      }
    }
    return null;
  }, [product?._id, totalSummary?.shippingIssues]);

  // Update delivery error and success message when totalSummary changes
  useEffect(() => {
    if (totalSummary) {
      const deliveryIssue = checkProductDeliveryIssue();
      if (deliveryIssue) {
        setDeliveryError(deliveryIssue);
        setSuccessMessage(null);
      } else {
        setDeliveryError(null);
        setSuccessMessage("Delivery Available for this Pincode");
      }
    } else {
      setDeliveryError(null);
      setSuccessMessage(null);
    }
  }, [totalSummary, checkProductDeliveryIssue]);

  const checkDelivery = async () => {
    if (!pincode || pincode.length !== 6) {
      setError("Please enter a valid 6-digit pincode");
      return;
    }
    setError(null);
    setDeliveryError(null);
    setSuccessMessage(null);
    setLoading(true);

    try {
      const response = await getCatalogueProductsTotalAmountApi({
        products: [
          {
            ...product,
            quantity: 1,
            itemType: "product",
            selectedVariant: product?.variants[0],
            catalogueType: "product",
          },
        ],
        deliveryAddress: { pincode: pincode },
      });

      if (response?.message === "success") {
        setTotalSummary(response.data);
      } else {
        // If API call succeeds but business logic fails, reset summary.
        setTotalSummary(null);
      }
    } catch (error) {
      console.error("Failed to get total amount:", error);
      setTotalSummary(null);
    } finally {
      setLoading(false);

      const updatedRecent = [
        {
          pincode,
          checkedAt: new Date().toISOString(),
        },
        ...recentPincodes.filter((p) => p.pincode !== pincode),
      ].slice(0, 5);

      setRecentPincodes(updatedRecent);
      localStorage.setItem(
        "recentDeliveryPincodes",
        JSON.stringify(updatedRecent)
      );
    }
  };

  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Show suggestions when pincode is empty or has 1-3 digits
  useEffect(() => {
    if (pincode.length >= 3) {
      setShowSuggestions(false);
    }
  }, [pincode]);

  const handleSuggestionClick = (suggestedPincode) => {
    setPincode(suggestedPincode);
    setShowSuggestions(false);
  };

  return (
    <>
      <div className="min-w-full max-w-fit" ref={wrapperRef}>
        <div className="relative">
          <h3 className="text-sm font-semibold text-gray-800">Delivery</h3>
          <div className="flex gap-2 mb-3">
            <div className="relative">
              <input
                type="text"
                value={pincode}
                onChange={(e) => {
                  setPincode(e.target.value.replace(/\D/g, "").slice(0, 6));
                  setError(null);
                  setDeliveryError(null);
                  setSuccessMessage(null);
                  if (e.target.value.length <= 3) {
                    setShowSuggestions(true);
                  }
                }}
                onFocus={() => pincode.length <= 3 && setShowSuggestions(true)}
                placeholder="Enter Delivery Pincode"
                className={`flex-1 px-4 py-2.5 borde r-b border-b-2 ${
                  error || deliveryError
                    ? "focus:border-red-500 border-red-300"
                    : successMessage
                    ? "focus:border-green-500 border-green-300"
                    : "focus:border-blue-500 border-gray-300"
                } outline-none text-black w-full`}
                maxLength={6}
              />

              {/* Suggestion Dropdown */}
              {showSuggestions && recentPincodes.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg">
                  <div className="p-2 text-xs text-gray-500 border-b">
                    Recently checked
                  </div>
                  {recentPincodes.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => handleSuggestionClick(item.pincode)}
                      className="w-full px-3 py-2 text-sm text-left hover:bg-gray-50 flex justify-between items-center"
                    >
                      <span>{item.pincode}</span>
                      <span className="text-xs text-gray-400">
                        {new Date(item.checkedAt).toLocaleDateString()}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Messages */}
              {successMessage && (
                <p className="text-xs text-green-600 mt-1">{successMessage}</p>
              )}
              {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
              {deliveryError && !error && (
                <p className="text-xs text-red-600 mt-1">{deliveryError}</p>
              )}
            </div>
            <button
              onClick={checkDelivery}
              disabled={loading || pincode.length !== 6}
              className="px-5 text-blue-600 font-medium disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              {loading ? "Checking..." : "Check"}
            </button>
          </div>
        </div>
      </div>

      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </>
  );
};

export default CheckPinCodeForDeliveryAvailability;
