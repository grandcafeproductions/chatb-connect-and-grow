"use client";
import AlertModal from "@/components/ui/modal/alertModal";
// SendEnquiryRequestSummary.js
import { formatToINR } from "@/utils/price/priceUtil";
import { useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";

const STORAGE_KEY = "webOrderSendEnquiryRequestItemData";
const STORAGE_KEY2 = "webOrderSendEnquiryRequestItemWithPriceData";

const SendEnquiryRequestSummary = ({
  customerAuthData,
  widgetData,
  onTopicSelect,
  simulateTyping,
  addMessage,
  onClose,
  handleQuickReply,
  getDisplayDateLabel,
  getActionCandidates,
}) => {
  const [cart, setCart] = useState([]);
  const [isWithPrice, setIsWithPrice] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    const getValidatedData = () => {
      // Define the keys in order of priority
      const keyPriorityList = [
        { key: STORAGE_KEY2, withPrice: true },
        { key: STORAGE_KEY, withPrice: false },
      ];

      // Loop through the priority list
      for (const { key, withPrice } of keyPriorityList) {
        // Check sessionStorage first, then localStorage for each key
        const rawData =
          sessionStorage.getItem(key) || localStorage.getItem(key);

        if (rawData) {
          try {
            // Attempt to parse the data
            const data = JSON.parse(rawData);

            // Validate the parsed data structure
            const isValid = data && (data.slug || data.productId);
            if (isValid) {
              return { data, withPrice };
            } else {
              console.warn(
                `Data found for key "${key}" is invalid. Required fields missing.`,
              );
              // Continue to the next key in the priority list
              continue;
            }
          } catch (error) {
            // Handle JSON parsing errors
            console.error(`Failed to parse data from key "${key}":`, error);
            // Purge the invalid data to prevent future errors
            sessionStorage.removeItem(key);
            localStorage.removeItem(key);
            // Continue to the next key in the loop
            continue;
          }
        }
      }

      // Return null if no valid data was found in any key
      return null;
    };

    // Execute the function and handle the result
    const result = getValidatedData();

    if (result) {
      setCart([result.data]);
      setIsWithPrice(result.withPrice);
    }
  }, []);

  const updateCartItem = (index, field, value) => {
    setCart((prevCart) => {
      const newCart = [...prevCart];
      newCart[index] = { ...newCart[index], [field]: value };
      return newCart;
    });
  };

  const removeFromCart = (index) => {
    setCart((prevCart) => {
      const newCart = [...prevCart];
      newCart.splice(index, 1);
      return newCart;
    });
    // Clean up both storage keys
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY2);
    localStorage.removeItem(STORAGE_KEY2);
    onClose?.();
  };

  const clearCart = () => {
    setCart([]);
    // Clean up both storage keys
    sessionStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(STORAGE_KEY);
    sessionStorage.removeItem(STORAGE_KEY2);
    localStorage.removeItem(STORAGE_KEY2);
    onClose?.();
  };

  const sendEnquiryRequest = async (orderItems = []) => {
    if (!orderItems?.length) return;

    const displayDate = getDisplayDateLabel?.() || "";
    const actions = getActionCandidates?.() || {};
    let messageContent = {};
    let messageType = "webchat_service_request_template";

    if (isWithPrice) {
      const items = orderItems.map((item, index) => {
        let originalUnit = 0;
        let discountUnit = 0;
        let finalUnit = 0;
        const qty = item?.itemType === "product" ? item?.quantity || 1 : 1;

        if (item?.itemType === "product") {
          let variant = item.selectedVariant;
          if (!variant && item.variants?.length > 0) variant = item.variants[0];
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

        return {
          id: item?.id || index,
          name: item?.name,
          type: item?.itemType,
          quantity: qty,
          image: item?.images?.[0] || null,
          video: item?.video || null,
          variant:
            item?.itemType === "product"
              ? {
                  name: item?.selectedVariant?.name || null,
                  originalPrice: originalUnit,
                  discountPrice: discountUnit,
                  finalPrice: finalUnit,
                }
              : null,
          package:
            item?.itemType === "service"
              ? {
                  name: item?.selectedPackage?.name || null,
                  originalPrice: originalUnit,
                  discountPrice: discountUnit,
                  finalPrice: finalUnit,
                  discountPercentage:
                    item?.selectedPackage?.discountPercentage || 0,
                }
              : null,
          pricing: {
            unitPrice: {
              original: originalUnit,
              discount: discountUnit,
              final: finalUnit,
            },
            totalPrice: {
              original: originalTotal,
              discount: discountTotal,
              final: finalTotal,
            },
          },
        };
      });

      const totalPricing = items.reduce(
        (acc, item) => ({
          originalTotal: acc.originalTotal + item.pricing.totalPrice.original,
          discountTotal: acc.discountTotal + item.pricing.totalPrice.discount,
          finalTotal: acc.finalTotal + item.pricing.totalPrice.final,
        }),
        { originalTotal: 0, discountTotal: 0, finalTotal: 0 },
      );

      const itemRows = items.map((item) => ({
        label: `${item.name}${item.quantity > 1 ? ` ×${item.quantity}` : ""}`,
        value: formatToINR(item.pricing.totalPrice.final.toFixed(2)),
      }));

      const detailFields = [
        {
          label: "Items",
          value: String(items.length),
        },
        {
          label: "Quantity",
          value: String(items.reduce((acc, item) => acc + item.quantity, 0)),
        },
        totalPricing.discountTotal > 0
          ? {
              label: "Discount",
              value: `-${formatToINR(totalPricing.discountTotal.toFixed(2))}`,
            }
          : null,
      ].filter(Boolean);

      messageContent = {
        templateType: "order_summary",
        header: "Enquiry Summary",
        headerMeta: displayDate,
        title:
          items.length > 1
            ? "Selected Items"
            : `${items[0]?.type === "service" ? "Service" : "Product"} Enquiry`,
        items: itemRows,
        fields: detailFields,
        summary: {
          label: "Price",
          value: formatToINR(totalPricing.finalTotal.toFixed(2)),
        },
        primaryAction: actions.primaryAction,
        secondaryAction: actions.secondaryAction,
      };
      messageType = "webchat_order_summary_template";
    } else {
      const item = orderItems[0];
      const selectedVariantName =
        item?.itemType === "product" ? item?.selectedVariant?.name : "";
      const selectedPackageName =
        item?.itemType === "service" ? item?.selectedPackage?.name : "";

      const fields = [
        { label: "Name", value: item?.name },
        {
          label: "Type",
          value: item?.itemType === "service" ? "Service" : "Product",
        },
        { label: "Variant", value: selectedVariantName },
        { label: "Package", value: selectedPackageName },
        { label: "Description", value: item?.description },
      ].filter((field) => field?.value);

      messageContent = {
        templateType: "service_request",
        header: "Service Request",
        headerMeta: displayDate,
        title: item?.name || "Enquiry",
        fields,
        primaryAction: actions.primaryAction,
        secondaryAction: actions.secondaryAction,
      };
      messageType = "webchat_service_request_template";
    }

    onTopicSelect(messageContent, messageType);

    const quickReply = {
      title: "Enquiry received!",
      message:
        "Our team will respond to you shortly with detailed quotation and availability.",
      icon: "clock",
    };

    setTimeout(() => {
      handleQuickReply(quickReply, "quick_reply");
    }, 1000);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-2 h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          Send Enquiry Request
        </h3>
        {cart?.length > 0 && (
          <button
            onClick={clearCart}
            className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
          >
            <IoMdClose className="h-4 w-4" />
          </button>
        )}
      </div>

      {cart?.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-center">
          <p className="text-gray-500">Your cart is empty</p>
        </div>
      ) : (
        <>
          <div className="space-y-4 overflow-y-auto pr-2 flex-1">
            {cart.map((item, index) => (
              <div
                key={`cart-item-${index}-${item?._id || index}`}
                className="border-b pb-4 last:border-b-0"
              >
                <div className="flex justify-between items-start gap-3">
                  <div className="flex items-start gap-3">
                    {item?.images?.[0] ? (
                      <img
                        src={item?.images[0]}
                        alt={item?.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                    ) : item?.video ? (
                      <video
                        src={item?.video}
                        alt={item?.name}
                        className="w-16 h-16 object-cover rounded"
                        controls
                        muted
                        loop
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 rounded flex items-center justify-center">
                        <span className="text-gray-400 text-xs">No Image</span>
                      </div>
                    )}
                    <div className="flex-1">
                      <h4 className="text-sm font-medium">{item?.name}</h4>
                      <p className="text-sm line-clamp-2 whitespace-pre-line">
                        {item?.description || ""}
                      </p>
                      {/* Variant Selection for Products */}
                      {item?.itemType === "product" &&
                        item?.variants?.length > 0 && (
                          <div className="mt-2 flex-1">
                            <select
                              value={
                                item?.selectedVariant?._id ||
                                item?.variants?.[0]?._id
                              }
                              onChange={(e) => {
                                const variant = item?.variants.find(
                                  (v) => v._id === e.target.value,
                                );
                                if (variant?.stock <= 0) {
                                  setSnackbar({
                                    open: true,
                                    message: "Out of stock",
                                    severity: "error",
                                  });
                                  return;
                                }
                                updateCartItem(
                                  index,
                                  "selectedVariant",
                                  variant,
                                );
                                updateCartItem(index, "quantity", 1);
                              }}
                              className="text-xs p-1.5 border rounded bg-white w-full"
                            >
                              {item?.variants.map((variant) => {
                                let basePrice = variant?.basePrice || 0;
                                let salePrice = variant?.salePrice || basePrice;

                                // Apply tax if applicable at product level
                                if (item?.pricing?.taxApplicable) {
                                  const taxMultiplier =
                                    1 + (item?.pricing?.taxRate || 0) / 100;
                                  basePrice = basePrice * taxMultiplier;
                                  salePrice = salePrice * taxMultiplier;
                                }

                                return (
                                  <option
                                    key={variant?._id}
                                    value={variant?._id}
                                  >
                                    {variant?.name} (
                                    {formatToINR(salePrice || basePrice)})
                                  </option>
                                );
                              })}
                            </select>
                          </div>
                        )}

                      {/* Package Selection for Services */}
                      {item?.itemType === "service" &&
                        item?.packages?.length > 0 && (
                          <div className="mt-2">
                            <select
                              value={
                                item?.selectedPackage?._id ||
                                item?.packages?.[0]?._id
                              }
                              onChange={(e) => {
                                const pkg = item?.packages.find(
                                  (p) => p._id === e.target.value,
                                );
                                updateCartItem(index, "selectedPackage", pkg);
                              }}
                              className="text-xs p-1.5 border rounded bg-white w-full"
                            >
                              {item?.packages.map((pkg) => {
                                let pkgPrice = pkg.price || 0;

                                // Apply tax if applicable
                                if (item?.taxApplicable) {
                                  const taxMultiplier =
                                    1 + (item?.taxRate || 0) / 100;
                                  pkgPrice = pkgPrice * taxMultiplier;
                                }

                                // Apply discount if applicable
                                const finalPrice =
                                  pkg.discountPercentage > 0
                                    ? pkgPrice *
                                      (1 - pkg.discountPercentage / 100)
                                    : pkgPrice;

                                return (
                                  <option key={pkg._id} value={pkg._id}>
                                    {pkg.name} (
                                    {formatToINR(finalPrice.toFixed(2))})
                                  </option>
                                );
                              })}
                            </select>
                          </div>
                        )}
                    </div>
                  </div>
                  {isWithPrice ? (
                    <div className="flex flex-col items-end">
                      {(() => {
                        let originalUnit = 0;
                        let discountUnit = 0;
                        let finalUnit = 0;

                        if (item.itemType === "product") {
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
                        } else if (item.itemType === "service") {
                          let pkg = item.selectedPackage;
                          if (!pkg && item.packages?.length > 0)
                            pkg = item.packages[0];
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

                        return (
                          <div className="text-right">
                            {discountUnit > 0 && (
                              <div className="text-xs text-gray-500 line-through">
                                {formatToINR(originalUnit.toFixed(2))}
                              </div>
                            )}
                            <div className="text-sm font-medium">
                              {formatToINR(finalUnit.toFixed(2))}
                            </div>
                            {discountUnit > 0 && (
                              <div className="text-xs text-green-600">
                                Save {formatToINR(discountUnit.toFixed(2))}
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      {/* Quantity Controls for Products */}
                      {item?.itemType === "product" && (
                        <div className="flex items-center mt-3">
                          <button
                            onClick={() =>
                              updateCartItem(
                                index,
                                "quantity",
                                Math.max(1, (item?.quantity || 1) - 1),
                              )
                            }
                            className="w-6 h-6 flex items-center justify-center border rounded-l bg-gray-100 hover:bg-gray-200"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            max={
                              item?.selectedVariant?.stock ||
                              (item?.variants?.length > 0
                                ? item?.variants?.[0]?.stock
                                : item?.inventory?.totalQuantity)
                            }
                            value={item?.quantity || 1}
                            onChange={(e) => {
                              let value = Number(e.target.value);
                              const maxQty =
                                item?.selectedVariant?.stock ||
                                (item?.variants?.length > 0
                                  ? item?.variants?.[0]?.stock
                                  : item?.inventory?.totalQuantity);
                              if (isNaN(value)) value = 1;
                              if (value < 1) value = 1;
                              if (value > maxQty) value = maxQty;
                              updateCartItem(index, "quantity", value);
                            }}
                            className="w-10 h-6 text-center border-t border-b text-sm"
                          />
                          <button
                            onClick={() => {
                              const maxQty =
                                item?.selectedVariant?.stock ||
                                (item?.variants?.length > 0
                                  ? item?.variants?.[0]?.stock
                                  : item?.inventory?.totalQuantity);
                              updateCartItem(
                                index,
                                "quantity",
                                Math.min((item?.quantity || 1) + 1, maxQty),
                              );
                            }}
                            className="w-6 h-6 flex items-center justify-center border rounded-r bg-gray-100 hover:bg-gray-200"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  ) : null}
                </div>
                <div className="flex justify-end mt-2">
                  <button
                    onClick={() => removeFromCart(index)}
                    className="text-xs text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t pt-4 mt-4">
            {isWithPrice && (
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-xs text-blue-700 font-medium mb-1">
                  Detailed Enquiry Request
                </p>
                <p className="text-xs text-gray-600">
                  This enquiry includes pricing, variants, and quantity details
                  for accurate quotation.
                </p>
              </div>
            )}
            <button
              onClick={() => sendEnquiryRequest(cart)}
              disabled={cart.length === 0}
              type="button"
              className="w-full bg-blue-600 text-white py-2.5 rounded-md transition-colors font-medium
               hover:bg-blue-700
               disabled:opacity-50 disabled:cursor-not-allowed disabled:bg-blue-600"
            >
              {isWithPrice
                ? "Send Detailed Enquiry Request"
                : "Send Enquiry Request"}
            </button>
          </div>
        </>
      )}

      <AlertModal setSnackbar={setSnackbar} snackbar={snackbar} />
    </div>
  );
};

export default SendEnquiryRequestSummary;
