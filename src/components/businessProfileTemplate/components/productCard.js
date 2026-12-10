import React, { useEffect, useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import { formatToINR } from "@/utils/price/priceUtil";
import { useRouter, useSearchParams } from "next/navigation";

export function ProductCard({
  product,
  cart = [],
  onAddToCart,
  onUpdateQuantity,
  onRemoveFromCart,
  onBuyNow,
  handleSendEnquiryRequest,
  baseUrl = "",
}) {
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [variants, setVariants] = useState([]);
  const router = useRouter();
  const searchParamsRO = useSearchParams();
  const isService = product?.type === "service";

  useEffect(() => {
    if (product?.variants?.length > 0) {
      const inStockVariant = product.variants.find((v) => v.stock > 0);
      setSelectedVariant(inStockVariant || product.variants[0]);
      setVariants(product?.variants);
    } else {
      setSelectedVariant(null);
    }
  }, [product]);

  // Check if product has variants
  const hasVariants = product?.variants?.length > 0;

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

  // Find if this product (with selected variant) is in cart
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

  // Determine max quantity based on variant or product stock
  const maxQty = selectedVariant
    ? selectedVariant.stock
    : product?.inventory?.totalQuantity || Infinity;

  const stockStatus = product?.inventory?.stockStatus;

  //  || hasVariants && variants
  //   ? variants?.reduce((sum, v) => sum + v.stock, 0) > 0
  //     ? "In Stock"
  //     : "Out of Stock"
  //   : //  selectedVariant.stock > 0
  //     //   ? "In Stock"
  //     //   : "Out of Stock"
  //     product?.inventory?.stockStatus || "Out of Stock";

  // Handle add to cart with selected variant
  const handleAddToCart = () => {
    if (hasVariants && !selectedVariant) {
      // You might want to show an error or select the first variant by default
      setSelectedVariant(product?.variants[0]);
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

  const handleProductDetailsPage = () => {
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
    // const params = new URLSearchParams(searchParamsRO?.toString() || "");
    // params.set("name", product?.slug || "");
    // router.push(`${baseUrl}/product-details?${params.toString()}`);
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group hover:shadow-lg transition-all duration-300">
        {/* Product Image */}
        <div
          onClick={handleProductDetailsPage}
          className="relative aspect-square overflow-hidden cursor-pointer"
        >
          {product?.images?.[0] ? (
            <img
              src={product?.images[0]}
              alt={product?.name || "Product Image"}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : product?.video ? (
            <video
              src={product?.video}
              controls
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src="/assets/img/noImage/default-image.jpg"
              alt="Placeholder"
              className="w-full h-full object-cover"
            />
          )}

          {/* Discount Badge */}
          {hasDiscount && (
            <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              {Math.round((1 - salePrice / basePrice) * 100)}%
            </div>
          )}

          {/* Featured Badge */}
          {product?.featured && (
            <div className="absolute top-3 right-3 bg-blue-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
              Featured
            </div>
          )}

          {/* Out of Stock Overlay */}
          {!isService && stockStatus === "Out of Stock" && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="text-white font-semibold">Out of Stock</span>
            </div>
          )}

          {/* Quick Action Buttons */}
          {/* <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col space-y-2">
            <button
              onClick={handleProductDetailsPage}
              className="p-2 bg-white rounded-lg shadow-md hover:bg-gray-50 transition-colors"
            >
              <Eye className="h-4 w-4 text-gray-600" />
            </button>
          </div> */}
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Category */}
          <div
            onClick={handleProductDetailsPage}
            className="mb-2 cursor-pointer"
          >
            <span className="text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded">
              {product?.categoryName || product?.categoryId?.name || "General"}
            </span>
          </div>

          {/* Name */}
          <h3
            onClick={handleProductDetailsPage}
            className="cursor-pointer font-semibold text-gray-900 mb-2 truncate line-clamp-1 group-hover:text-blue-600 transition-colors"
          >
            {product?.name || "Unnamed Product"}
          </h3>

          {/* Description */}
          <p
            onClick={handleProductDetailsPage}
            className="cursor-pointer text-sm text-gray-600 mb-3 truncate"
          >
            {product?.description || "No description available."}
          </p>

          {/* Rating */}
          {product?.rating && (
            <div
              onClick={handleProductDetailsPage}
              className="cursor-pointer flex items-center mb-3"
            >
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={
                      i < Math.floor(product?.rating || 0)
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">
                ({product?.reviewCount || 0})
              </span>
            </div>
          )}

          {/* Price & Stock */}
          {product?.pricing?.priceVisible && (
            <div
              onClick={handleProductDetailsPage}
              className="cursor-pointer flex items-center justify-between mb-4"
            >
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatToINR(salePrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatToINR(basePrice)}
                  </span>
                )}
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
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
            <div
              onClick={handleProductDetailsPage}
              className="cursor-pointer flex items-center justify-between mb-4"
            >
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900">
                  {formatToINR(salePrice)}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-gray-500 line-through">
                    {formatToINR(basePrice)}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 w-full items">
            {isService ? (
              <>
                {product?.priceVisible ? (
                  <button
                    onClick={() => handleSendEnquiryRequest(product)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <span className="text-sm font-medium">
                      {product?.button || "Book Now"}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => handleSendEnquiryRequest(product)}
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <span className="text-sm font-medium">
                      Send Enquiry Request
                    </span>
                  </button>
                )}
              </>
            ) : product?.pricing?.priceVisible ? (
              <>
                {/* Add to Cart / Quantity Control */}
                {product.button == "Buy" || product.button == "Book" ? (
                  <>
                    {isInCart ? (
                      <div className="flex items-center justify-between flex-1 border border-blue-600 rounded-lg overflow-hidden">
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
                          className="flex items-center justify-center w-10 h-10 text-blue-600 hover:bg-blue-50 transition-colors"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-medium text-blue-600 px-2">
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
                          className="flex items-center justify-center w-10 h-10 text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={handleAddToCart}
                        disabled={
                          stockStatus === "Out of Stock" ||
                          (hasVariants && !selectedVariant)
                        }
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ShoppingCart className="h-4 w-4" />
                        <span className="text-sm font-medium">Add</span>
                      </button>
                    )}
                  </>
                ) : null}
                {/* Buy Now */}
                <button
                  onClick={() => handleProductButtonClick(product?.button)}
                  disabled={
                    stockStatus === "Out of Stock" ||
                    (hasVariants && !selectedVariant)
                  }
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-sm font-medium">
                    {product.button || ""}{" "}
                    {currentQuantity > 0 && `(${currentQuantity})`}
                  </span>
                </button>
              </>
            ) : (
              <button
                onClick={() => handleSendEnquiryRequest(product)}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <span className="text-sm font-medium">
                  Send Enquiry Request
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
