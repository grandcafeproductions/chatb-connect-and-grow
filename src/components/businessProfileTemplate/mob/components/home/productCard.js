import React, { useEffect, useState } from "react";
import { Minus, Plus, Star, ShoppingCart } from "lucide-react";
import { formatToINR } from "@/utils/price/priceUtil";
import { useRouter, useSearchParams } from "next/navigation";

export const ProductCard = ({
  product,
  cart = [],
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onBuyNow,
  handleSendEnquiryRequest,
  baseUrl = "",
}) => {
  // Check if product has variants
  const hasVariants = product?.variants?.length > 0;
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isHovered, setIsHovered] = useState(false);
  const router = useRouter();
  const searchParamsRO = useSearchParams();
  const isService = product?.type === "service";

  useEffect(() => {
    if (product?.variants?.length > 0) {
      setSelectedVariant(product.variants[0]);
    } else {
      setSelectedVariant(null);
    }
  }, [product]);

  // Helper function to calculate price with tax
  const calculatePriceWithTax = (basePrice) => {
    if (!product?.pricing?.taxApplicable) return basePrice;

    const taxMultiplier = 1 + (product?.pricing?.taxRate || 0) / 100;
    return basePrice * taxMultiplier;
  };

  // Determine prices with tax
  const getCurrentPrice = () => {
    let basePrice, salePrice;

    if (hasVariants && selectedVariant) {
      basePrice = selectedVariant.basePrice || 0;
      salePrice = selectedVariant.salePrice || basePrice;
    } else if (isService) {
      let pkg = product?.packages?.[0];
      if (!pkg) {
        return { basePrice: 0, salePrice: 0 };
      }

      const preTax = pkg.price || 0;
      const taxMult = product.taxApplicable
        ? 1 + (product.taxRate || 0) / 100
        : 1;

      const originalUnit = preTax * taxMult;
      const discPercent = pkg.discountPercentage || 0;
      const finalUnit = originalUnit * (1 - discPercent / 100);

      basePrice = originalUnit;
      salePrice = finalUnit;
      return { basePrice, salePrice };
    } else {
      basePrice = product?.pricing?.basePrice || product?.price || 0;
      salePrice = product?.pricing?.salePrice || basePrice;
    }

    // Apply tax if applicable
    if (product?.pricing?.taxApplicable) {
      basePrice = calculatePriceWithTax(basePrice);
      salePrice = calculatePriceWithTax(salePrice);
    }

    return { basePrice, salePrice };
  };

  const { basePrice, salePrice } = getCurrentPrice();
  const hasDiscount = salePrice < basePrice;

  const existingCartItemIndex = cart.findIndex((cartItem) => {
    if (cartItem?._id === product?._id) {
      if (hasVariants) {
        return cartItem?.selectedVariant?._id === selectedVariant?._id;
      }
      return true; // For products without variants, just match by product ID
    }
    return false;
  });

  const isInCart = existingCartItemIndex >= 0;
  const currentQuantity = isInCart ? cart[existingCartItemIndex].quantity : 0;

  // Determine max quantity
  const maxQty = selectedVariant
    ? selectedVariant.stock
    : product?.inventory?.totalQuantity || product?.totalQuantity || Infinity;

  const stockStatus = product?.inventory?.stockStatus;
  //  || hasVariants && selectedVariant
  //     ? selectedVariant.stock > 0
  //       ? "In Stock"
  //       : "Out of Stock"
  //     : product.inventory?.stockStatus ||
  //       (product.totalQuantity > 0 ? "In Stock" : "Out of Stock");

  // Handle variant selection
  const handleVariantChange = (e) => {
    const variant = product.variants.find((v) => v._id === e.target.value);
    setSelectedVariant(variant);
  };

  // Handle add to cart
  const handleAddToCart = () => {
    if (hasVariants && !selectedVariant && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
      onAddToCart({
        item: product,
        selectedVariant: product?.variants[0],
        catalogueType: "product",
      });
    } else {
      onAddToCart({
        item: product,
        selectedVariant: selectedVariant,
        catalogueType: "product",
      });
    }
  };

  // Get first image or video
  const firstImage = product?.images?.[0];
  const hasVideo = product?.video;

  const handleBuyNow = () => {
    onBuyNow({
      item: product,
      quantity: currentQuantity || 1,
      selectedVariant: selectedVariant || product?.variants[0] || null,
      catalogueType: "product",
    });
  };

  const handleProductButtonClick = (button) => {
    if (button == "Buy" || button == "Book") {
      handleBuyNow();
    } else if (button == "Chat" || button == "Contact") {
      const itemDetails = {
        ...product,
        quantity: currentQuantity || 1,
        selectedVariant: selectedVariant || product?.variants[0] || null,
        selectedPackage: null,
        itemType: "product",
        addedAt: Date.now(),
      };
      handleSendEnquiryRequest(
        itemDetails,
        "webOrderSendEnquiryRequestItemWithPriceData"
      );
    } else {
      handleSendEnquiryRequest(
        product,
        "webOrderSendEnquiryRequestItemWithPriceData"
      );
    }
  };

  const handleViewDetails = () => {
    const url = new URL(
      `${baseUrl}/${isService ? "service" : "product"}/${product?.slug}`,
      window.location.origin
    );
    // Add all existing search params except 'path'
    if (searchParamsRO) {
      searchParamsRO.forEach((value, key) => {
        if (key !== "path") {
          url.searchParams.set(key, value);
        }
      });
    }

    router.push(url.pathname + url.search);
  };

  return (
    <div
      className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Media Section */}
      <div className="relative flex-shrink-0" onClick={handleViewDetails}>
        <div className="aspect-w-1 aspect-h-1 w-full h-40">
          {firstImage ? (
            <img
              src={firstImage}
              alt={product?.name || "Product image"}
              className="w-full h-full object-cover"
            />
          ) : hasVideo ? (
            <video
              src={product.video}
              alt={product?.name}
              className="w-full h-full object-cover"
              controls={isHovered}
              muted
              loop
              playsInline
            />
          ) : (
            <div className="w-full h-full bg-gray-100 flex items-center justify-center">
              <span className="text-gray-400 text-sm">No Image</span>
            </div>
          )}
        </div>

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold">
            {Math.round((1 - salePrice / basePrice) * 100)}% OFF
          </div>
        )}

        {/* Out of Stock Overlay */}
        {!isService && stockStatus === "Out of Stock" && (
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      {/* Product Info Section */}
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="font-medium text-gray-900 text-sm mb-1 line-clamp-2">
          {product.name || "Unnamed Product"}
        </h3>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating || 0)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-xs text-gray-500 ml-1">
              ({product.rating?.toFixed(1) || "0.0"})
            </span>
          </div>
        )}

        {/* Price and Stock Status */}
        {product?.pricing?.priceVisible && (
          <div className="flex flex-wrap items-center justify-between mb-2 mt-auto">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-blue-600 text-sm">
                {formatToINR(salePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-500 line-through">
                  {formatToINR(basePrice)}
                </span>
              )}
            </div>
            <span
              className={`text-xs px-1.5 py-0.5 rounded-full ${
                stockStatus === "In Stock"
                  ? "bg-green-100 text-green-800"
                  : stockStatus === "Low Stock"
                  ? "bg-yellow-100 text-yellow-800"
                  : "bg-red-100 text-red-800"
              }`}
            >
              {stockStatus}
            </span>
          </div>
        )}
        {isService && product?.priceVisible && (
          <div className="flex flex-wrap items-center justify-between mb-2 mt-auto">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-blue-600 text-sm">
                {formatToINR(salePrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-gray-500 line-through">
                  {formatToINR(basePrice)}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Add to Cart / Quantity Controls */}
        {isService ? (
          <>
            {product?.priceVisible ? (
              <button
                onClick={() => handleSendEnquiryRequest(product)}
                className="w-full px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {product?.button || "Book Now"}
              </button>
            ) : (
              <button
                onClick={() => handleSendEnquiryRequest(product)}
                className="w-full px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Enquiry Request
              </button>
            )}
          </>
        ) : product?.pricing?.priceVisible ? (
          <>
            {product.button == "Buy" || product.button == "Book" ? (
              <>
                {isInCart ? (
                  <div className="flex items-center justify-between space-x-2 mb-2">
                    <div className="flex-1 flex items-center justify-center space-x-2 px-2 py-1.5 border border-blue-600 rounded-lg">
                      <button
                        onClick={() => {
                          const newQty = currentQuantity - 1;
                          if (newQty <= 0) {
                            onRemoveFromCart(existingCartItemIndex);
                          } else {
                            onUpdateQuantity(
                              existingCartItemIndex,
                              "quantity",
                              newQty
                            );
                          }
                        }}
                        className="p-0.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-medium text-blue-600 min-w-[20px] text-center">
                        {currentQuantity}
                      </span>
                      <button
                        onClick={() => {
                          const newQty = currentQuantity + 1;
                          if (newQty <= maxQty) {
                            onUpdateQuantity(
                              existingCartItemIndex,
                              "quantity",
                              newQty
                            );
                          }
                        }}
                        disabled={currentQuantity >= maxQty}
                        className="p-0.5 text-blue-600 hover:bg-blue-50 rounded transition-colors disabled:opacity-50"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleAddToCart}
                    disabled={stockStatus === "Out of Stock"}
                    className="w-full mb-2 px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-1"
                  >
                    <ShoppingCart className="h-3 w-3" />
                    Add
                  </button>
                )}
              </>
            ) : null}
            {/* <button
              onClick={() => handleProductButtonClick(product?.button)}
              disabled={stockStatus === "Out of Stock"}
              className="w-full px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {product?.button || ""}{" "}
              {currentQuantity > 0 ? <>({currentQuantity})</> : null}
            </button> */}
          </>
        ) : (
          <button
            onClick={() => handleSendEnquiryRequest(product)}
            className="w-full px-3 py-2 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send Enquiry Request
          </button>
        )}
      </div>
    </div>
  );
};
