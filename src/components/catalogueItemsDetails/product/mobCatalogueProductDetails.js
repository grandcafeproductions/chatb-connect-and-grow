"use client";
import React, {
  useState,
  useCallback,
  useMemo,
  useEffect,
  useRef,
} from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ShoppingCart,
  Plus,
  Minus,
  Star,
  Package,
  Truck,
  RefreshCw,
} from "lucide-react";
import { formatToINR } from "@/utils/price/priceUtil";
import { MediaModal } from "../MediaModal/MediaModal";
import { ProductErrorState } from "./ProductErrorState";
import { useCart } from "@/components/businessProfileTemplate/context/v1CartContext";
import Header from "@/components/businessProfileTemplate/mob/components/header";
import { RelatedProductsList } from "./relatedProductsList";
import CheckPinCodeForDeliveryAvailability from "./checkPinCodeForDeliveryAvailability";
import Link from "next/link";

export default function MobCatalogueProductDetailsClient({
  logo,
  baseUrl = "",
  initialProduct = null, // From SSR
}) {
  const product = initialProduct || {};
  const relatedProducts = initialProduct?.relatedItems || [];
  const { cartCount, cart, addToCart, removeFromCart, updateCartItem } =
    useCart();
  const [isMobile, setIsMobile] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);

  const [selectedImage, setSelectedImage] = useState(0);

  // Image swipe
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches.clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches.clientX;
  };
  const handleTouchEnd = () => {
    if (Math.abs(touchEndX.current - touchStartX.current) < 50) return;
    if (touchEndX.current < touchStartX.current) {
      setSelectedImage((prev) =>
        productImages.length ? (prev + 1) % productImages.length : 0
      );
    } else if (touchEndX.current > touchStartX.current) {
      setSelectedImage((prev) =>
        productImages.length
          ? prev === 0
            ? productImages.length - 1
            : prev - 1
          : 0
      );
    }
  };

  // Set variant index once product is loaded
  useEffect(() => {
    if (product?.variants && product.variants.length > 0) {
      const firstInStockIndex = product.variants.findIndex((v) => v.stock > 0);
      setSelectedVariantIndex(firstInStockIndex !== -1 ? firstInStockIndex : 0);
    }
  }, [product]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Price calculation logic
  const getEffectivePrice = useCallback(
    (base, sale) => {
      if (!product) return 0;
      const price = typeof sale === "number" && sale > 0 ? sale : base || 0;
      if (product?.pricing?.taxApplicable) {
        const taxMultiplier = 1 + (product?.pricing?.taxRate || 0) / 100;
        return price * taxMultiplier;
      }
      return price;
    },
    [product?.pricing?.taxApplicable, product?.pricing?.taxRate]
  );

  const productBasePrice = useCallback(() => {
    if (!product) return 0;
    const base = product?.pricing?.basePrice || 0;
    const sale = product?.pricing?.salePrice;
    return getEffectivePrice(base, sale);
  }, [product, getEffectivePrice]);

  const variantEffectivePrice = useCallback(
    (variant) => {
      if (!variant) return 0;
      const base = variant?.basePrice ?? 0;
      const sale =
        typeof variant?.salePrice === "number" ? variant.salePrice : undefined;
      return getEffectivePrice(base, sale);
    },
    [getEffectivePrice]
  );

  const getStrikePrice = (price) => {
    if (
      typeof product?.pricing?.discountPercentage === "number" &&
      product?.pricing?.discountPercentage > 0
    ) {
      return price / (1 - product?.pricing?.discountPercentage / 100);
    }
    return price;
    // return price * 1.2;
  };

  // Variants logic
  const hasVariants =
    Array.isArray(product?.variants) && product?.variants?.length > 0;
  const selectedVariant = hasVariants
    ? product?.variants[
        Math.min(selectedVariantIndex, product?.variants?.length - 1)
      ]
    : null;

  const displayedPrice = hasVariants
    ? variantEffectivePrice(selectedVariant)
    : productBasePrice();
  const displayedStrike = getStrikePrice(displayedPrice);

  const isPriceVisible = !!product?.pricing?.priceVisible;

  // Images and media
  const productImages = useMemo(() => {
    const imgs =
      Array.isArray(product?.images) && product?.images.length > 0
        ? product?.images
        : [];
    return imgs;
  }, [product?.images]);

  const hasVideo = !!product?.video;
  const imagesArray = Array.isArray(productImages) ? productImages : [];
  const media = hasVideo
    ? [
        ...imagesArray.map((src) => ({ type: "image", src })),
        { type: "video", src: product?.video },
      ]
    : imagesArray.map((src) => ({ type: "image", src }));

  // Stock logic
  const stockStatus = product?.inventory?.stockStatus || "In Stock";
  const outOfStock =
    stockStatus === "Out of Stock" ||
    (hasVariants &&
      typeof selectedVariant?.stock === "number" &&
      selectedVariant.stock <= 0);

  const maxQty = hasVariants
    ? selectedVariant?.stock ?? Infinity
    : product?.inventory?.totalQuantity ?? Infinity;

  // Cart item logic
  const existingCartItemIndex = cart.findIndex((cartItem) => {
    if (cartItem?._id === product?._id) {
      if (hasVariants) {
        return cartItem?.selectedVariant?._id === selectedVariant?._id;
      }
      return true;
    }
    return false;
  });

  const isInCart = existingCartItemIndex >= 0;
  const currentQuantity = isInCart ? cart[existingCartItemIndex].quantity : 0;

  const onBuyNow = ({
    item,
    quantity = 1,
    selectedPackage = null,
    selectedVariant = null,
    catalogueType = "product",
  }) => {
    let itemDetails = {
      ...item,
      quantity,
      selectedVariant: selectedVariant,
      selectedPackage: selectedPackage,
      itemType: catalogueType,
      addedAt: Date.now(),
    };
    localStorage.setItem("webOrderItemData", JSON.stringify(itemDetails));

    if (isMobile) {
      router.push(`${baseUrl}/chat?source=direct_buy`);
    } else {
      const currentPath = window.location.pathname;
      const params = new URLSearchParams(searchParams.toString());
      params.set("chat", "open");
      params.set("source", "direct_buy");
      const newUrl = `${currentPath}?${params.toString()}`;
      router.push(newUrl);
    }
  };

  const handleSendEnquiryRequest = (
    item,
    enquiryMode = "webOrderSendEnquiryRequestItemData"
  ) => {
    localStorage.setItem(
      enquiryMode || "webOrderSendEnquiryRequestItemData",
      JSON.stringify(item)
    );
    if (enquiryMode == "webOrderSendEnquiryRequestItemData") {
      sessionStorage.removeItem("webOrderSendEnquiryRequestItemWithPriceData");
      localStorage.removeItem("webOrderSendEnquiryRequestItemWithPriceData");
    } else {
      sessionStorage.removeItem("webOrderSendEnquiryRequestItemData");
      localStorage.removeItem("webOrderSendEnquiryRequestItemData");
    }

    const currentPath = window.location.pathname;
    const params = new URLSearchParams(searchParams.toString());
    params.set("chat", "open");
    params.set("source", "send_enquiry_request");
    const newUrl = `${currentPath}?${params.toString()}`;
    router.push(newUrl);
  };

  const openMediaModal = () => {
    if (media.length > 0) {
      setIsMediaModalOpen(true);
    }
  };

  const closeMediaModal = () => {
    setIsMediaModalOpen(false);
  };
  const handleAddToCart = () => {
    if (hasVariants && !selectedVariant) {
      addToCart({
        item: product,
        selectedVariant: product?.variants[0],
        catalogueType: "product",
      });
    } else {
      addToCart({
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
      selectedVariant: selectedVariant,
      catalogueType: "product",
    });
  };

  const handleQuantityDecrease = () => {
    const newQty = currentQuantity - 1;
    if (newQty <= 0) {
      removeFromCart(existingCartItemIndex);
    } else {
      updateCartItem(existingCartItemIndex, "quantity", newQty);
    }
  };

  const handleQuantityIncrease = () => {
    const newQty = currentQuantity + 1;
    if (newQty <= maxQty) {
      updateCartItem(existingCartItemIndex, "quantity", newQty);
    }
  };

  // Stock badge styling
  const getStockBadge = () => {
    const map = {
      "In Stock": {
        wrap: "bg-green-50 border-green-200",
        text: "text-green-800",
        msg: "✓ In Stock",
      },
      "Low Stock": {
        wrap: "bg-amber-50 border-amber-200",
        text: "text-amber-800",
        msg: "Low Stock",
      },
      "Out of Stock": {
        wrap: "bg-rose-50 border-rose-200",
        text: "text-rose-800",
        msg: "Out of Stock",
      },
    };
    return map[stockStatus] || map["In Stock"];
  };

  const sb = getStockBadge();
  const stockBadge = sb;
  // Share functionality
  const handleShare = async () => {
    const shareData = {
      title: product?.name,
      text: product?.description || `Check out ${product?.name}`,
      url: `${baseUrl}/product/${product?.slug}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        const url = shareData.url;
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(url);
        } else {
          const textArea = document.createElement("textarea");
          textArea.value = url;
          document.body.appendChild(textArea);
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        }
      }
    } catch (error) {
      console.error("Error sharing:", error);
      try {
        if (navigator.clipboard) {
          await navigator.clipboard.writeText(shareData.url);
        }
      } catch (clipboardError) {
        console.error("Clipboard access failed:", clipboardError);
      }
    }
  };

  // Error state
  if (!product) {
    return <ProductErrorState onRetry={() => router.refresh()} />;
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header
        logo={logo}
        baseUrl={baseUrl}
        title={"Product Details"}
        showBack={true}
        showSearch={false}
        showShare={true}
      />

      <div className="flex-grow w-full">
        <div
          className="relative overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {media.length > 0 ? (
            <>
              {/* Main media container */}
              <div className="relative bg-gray-100 overflow-hidden">
                <div
                  className="flex transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(-${selectedImage * 100}%)` }}
                >
                  {media.map((m, index) => (
                    <div
                      key={index}
                      className="w-full flex-shrink-0 aspect-video"
                    >
                      {m.type === "image" ? (
                        <img
                          src={m.src}
                          alt={`${product.name} image ${index + 1}`}
                          className="w-full h-full object-contain"
                          loading="lazy"
                          onClick={openMediaModal}
                        />
                      ) : (
                        <div className="relative w-full h-full bg-black">
                          <video
                            src={m.src}
                            className="w-full h-full object-contain"
                            controls
                            playsInline
                            preload="metadata"
                            poster={imagesArray?.[0] || undefined}
                            onClick={openMediaModal}
                          />
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Image counter */}
                {media.length > 1 && (
                  <div className="absolute top-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                    {selectedImage + 1} / {media.length}
                  </div>
                )}
              </div>

              {/* Thumbnails - Improved for mobile */}
              {media.length > 1 && (
                <div className="px-4 pt-3 pb-4">
                  <div className="flex gap-2 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                    {media.map((m, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 snap-start ${
                          selectedImage === index
                            ? "border-blue-600 ring-2 ring-blue-600/20"
                            : "border-gray-300"
                        }`}
                        aria-label={`View ${m.type} ${index + 1}`}
                      >
                        {m.type === "image" ? (
                          <img
                            src={m.src}
                            alt={`Thumbnail ${index + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full bg-black/90 flex items-center justify-center">
                            <div className="w-8 h-8 rounded-full bg-white/90 flex items-center justify-center">
                              <span className="text-black text-sm font-bold ml-0.5">
                                ▶
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Selected indicator */}
                        {selectedImage === index && (
                          <div className="absolute top-1 right-1 w-2 h-2 bg-blue-600 rounded-full"></div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="aspect-square bg-gray-100 flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <span className="text-gray-400 text-2xl">📷</span>
              </div>
              <span className="text-gray-500 text-sm font-medium">
                No Media Available
              </span>
            </div>
          )}
        </div>

        <div className="px-4 py-4">
          <div className="h-fit space-y-3 sm:space-y-6 mb-2 self-start">
            {/* Title and Category */}
            <div>
              <div className="flex items-center flex-wrap gap-2 mb-2">
                {product?.categoryId?.name && (
                  <span className="text-xs sm:text-sm text-blue-600 font-medium bg-blue-50 px-2 sm:px-3 py-1 rounded-full">
                    {product?.categoryId.name}
                  </span>
                )}
                {product?.featured && (
                  <span className="text-xs sm:text-sm text-purple-600 font-medium bg-purple-50 px-2 sm:px-3 py-1 rounded-full">
                    Featured
                  </span>
                )}
              </div>
              <h1 className="text-xl sm:text-3xl font-bold text-gray-900 mb-2 sm:mb-4 leading-tight">
                {product?.name}
              </h1>

              {product?.tags && product?.tags.length > 0 && (
                <div>
                  <div className="flex flex-wrap gap-2">
                    {product?.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 sm:px-3 py-1 bg-gray-100 text-gray-700 text-xs sm:text-sm rounded-full hover:bg-gray-200 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Rating */}
              {product?.rating && (
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.rating || 0)
                            ? "text-yellow-400 fill-current"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    ({product.rating?.toFixed(1) || "0.0"})
                  </span>
                  {product?.reviewCount && (
                    <>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">
                        {product.reviewCount} reviews
                      </span>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="border-t border-b border-gray-200 py-2 sm:py-4">
              {isPriceVisible ? (
                <>
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl sm:text-3xl font-bold text-blue-600">
                      {formatToINR(displayedPrice)}
                    </span>
                    {displayedStrike !== displayedPrice && (
                      <span className="text-lg sm:text-xl text-gray-500 line-through">
                        {formatToINR(displayedStrike)}
                      </span>
                    )}
                    {product?.pricing?.discountPercentage > 0 && (
                      <span className="text-sm sm:text-base font-medium text-green-600 bg-green-50 px-2 sm:px-3 py-1 rounded-full">
                        {product.pricing.discountPercentage}% OFF
                      </span>
                    )}
                  </div>
                  {product?.pricing?.taxApplicable && (
                    <p className="text-xs text-gray-500">Tax Included</p>
                  )}
                </>
              ) : (
                <div className="text-lg text-gray-600">Price on request</div>
              )}
            </div>

            {/* Variants */}
            {hasVariants && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-900">
                    {product?.variantTitle || "Choose Variant"}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {product?.variants?.map((v, idx) => {
                    const active = idx === selectedVariantIndex;
                    const disabled =
                      typeof v?.stock === "number" && v.stock <= 0;
                    const price = variantEffectivePrice(v);

                    return (
                      <button
                        key={v?._id || idx}
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setSelectedVariantIndex(idx);
                        }}
                        className={[
                          "px-3 py-2 rounded-lg border text-left transition-all",
                          "min-w-[104px] max-w-[50%] sm:max-w-none",
                          active
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-gray-300 bg-white text-gray-800 hover:border-blue-600",
                          disabled
                            ? "opacity-50 cursor-not-allowed"
                            : "cursor-pointer",
                        ].join(" ")}
                      >
                        <div className="flex flex-col items-start">
                          <span className="text-sm font-medium line-clamp-1">
                            {v?.name || "Variant"}
                          </span>
                          <span className="text-xs text-gray-600">
                            {formatToINR(price)}
                            {typeof v?.stock === "number" &&
                            v.stock <= 3 &&
                            v.stock > 0
                              ? ` • ${v.stock} left`
                              : ""}
                            {typeof v?.stock === "number" && v.stock === 0
                              ? " • Out of stock"
                              : ""}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Stock Status */}
            <div className="space-y-3">
              <div
                className={`${stockBadge.wrap} rounded-lg p-3 text-sm font-medium ${stockBadge.text} flex items-center gap-2`}
              >
                <Package className="h-4 w-4" />
                <div className="flex-1">
                  <span>{stockBadge.msg}</span>
                  {stockStatus === "Low Stock" && (
                    <p className="text-xs text-amber-600 mt-1">
                      Limited stock available
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product?.shipping?.available && (
                  <div className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 rounded-lg p-3">
                    <Truck className="h-4 w-4 text-green-600" />
                    <span>Shipping available</span>
                  </div>
                )}

                {product?.codAvailable && (
                  <div className="flex items-center gap-2 text-sm px-3 py-2 bg-green-50 rounded-lg">
                    <span className="text-green-500 font-bold">₹</span>
                    <span className="text-gray-700">
                      Pay on delivery might be available
                    </span>
                  </div>
                )}

                {product?.showRefundReturnStatus && (
                  <Link
                    href={`${baseUrl}/refund-return`}
                    className="inline-block"
                    title="View return policy details"
                  >
                    <div
                      className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg ${
                        product?.refundReturnAvailable
                          ? "bg-purple-50 hover:bg-purple-100"
                          : "bg-gray-100"
                      } transition-colors duration-200`}
                    >
                      <RefreshCw
                        className={`h-4 w-4 ${
                          product?.refundReturnAvailable
                            ? "text-purple-500"
                            : "text-gray-400"
                        }`}
                      />
                      <span
                        className={
                          product?.refundReturnAvailable
                            ? "text-gray-700"
                            : "text-gray-500"
                        }
                      >
                        {product?.refundReturnAvailable
                          ? "Easy Returns"
                          : "No Returns"}
                      </span>
                    </div>
                  </Link>
                )}
              </div>
            </div>
            <CheckPinCodeForDeliveryAvailability product={product} />

            {/* Product Specifications */}
            {product?.specifications &&
              Object.keys(product.specifications).length > 0 && (
                <div>
                  <h3 className="text-base sm:text-lg font-semibold mb-2">
                    Specifications
                  </h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    {Object.entries(product.specifications).map(
                      ([key, value]) => (
                        <div
                          key={key}
                          className="flex justify-between py-2 border-b border-gray-200 last:border-b-0"
                        >
                          <span className="text-sm text-gray-600">{key}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {value}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-2">Description</h3>
            <div className="text-base text-gray-600 leading-relaxed whitespace-pre-line">
              {product?.description ||
                `Experience the perfect blend of style and functionality with ${product?.name}.`}
            </div>
          </div>
          <div>
            {product?.keyHighlights?.length > 0 &&
              product?.keyHighlightsTitle && (
                <h3 className="text-lg font-semibold mb-2">
                  {product?.keyHighlightsTitle || ""}
                </h3>
              )}
            {product?.keyHighlights?.length > 0 && (
              <ul className="list-disc list-inside text-base text-gray-600">
                {product?.keyHighlights?.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="mt-4">
          <RelatedProductsList products={relatedProducts} baseUrl={baseUrl} />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg block">
        <div className="flex space-x-3">
          {isPriceVisible ? (
            <>
              {currentQuantity > 0 ? (
                <>
                  {/* Quantity Controls when item is in cart */}
                  <div className="flex-1 flex items-center justify-center bg-gray-50 border border-gray-200 rounded-xl">
                    <button
                      onClick={() => {
                        const newQty = currentQuantity - 1;
                        if (newQty <= 0) {
                          removeFromCart(existingCartItemIndex);
                        } else {
                          updateCartItem(
                            existingCartItemIndex,
                            "quantity",
                            newQty
                          );
                        }
                      }}
                      className="p-3 hover:bg-gray-100 rounded-l-xl transition-colors"
                    >
                      <Minus className="h-5 w-5 text-gray-600" />
                    </button>
                    <div className="flex items-center justify-center px-4 py-3 min-w-[80px]">
                      <ShoppingCart className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="font-medium text-gray-900">
                        {currentQuantity}
                      </span>
                    </div>
                    <button
                      onClick={() => {
                        const newQty = currentQuantity + 1;
                        if (newQty <= maxQty) {
                          updateCartItem(
                            existingCartItemIndex,
                            "quantity",
                            newQty
                          );
                        }
                      }}
                      className="p-3 hover:bg-gray-100 rounded-r-xl transition-colors"
                    >
                      <Plus className="h-5 w-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Buy Now button remains when items in cart */}
                  {!outOfStock && (
                    <button
                      onClick={() => handleBuyNow(product?.button)}
                      className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-medium transition-colors hover:bg-blue-700 flex items-center justify-center"
                    >
                      <span>
                        {product?.button || ""}{" "}
                        {currentQuantity > 0
                          ? formatToINR(displayedPrice * currentQuantity)
                          : formatToINR(displayedPrice)}
                      </span>
                    </button>
                  )}
                </>
              ) : (
                <>
                  {product.button == "Buy" || product.button == "Book" ? (
                    <button
                      onClick={handleAddToCart}
                      disabled={
                        stockStatus === "Out of Stock" ||
                        (hasVariants && !selectedVariant)
                      }
                      aria-disabled={outOfStock}
                      aria-label={outOfStock ? "Out of Stock" : "Add"}
                      className={`flex-1 ${
                        outOfStock
                          ? "bg-gray-300"
                          : "bg-blue-600 hover:bg-blue-700"
                      } text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center space-x-2`}
                    >
                      <ShoppingCart className="h-5 w-5" />
                      <span>{outOfStock ? "Out of Stock" : "Add"}</span>
                    </button>
                  ) : null}

                  {/* Secondary: Buy Now (only if actionable) */}
                  {!outOfStock && (
                    <button
                      onClick={() => handleBuyNow(product?.button)}
                      aria-label={product?.button || ""}
                      className="flex-1 bg-gray-100 text-gray-900 border border-gray-300 py-3 rounded-xl font-medium transition-colors hover:bg-gray-200 flex items-center justify-center"
                    >
                      <span>{product?.button || ""}</span>
                    </button>
                  )}
                </>
              )}
            </>
          ) : (
            // Any non-Buy label OR hidden price -> Enquiry
            <button
              onClick={() => handleSendEnquiryRequest(product)}
              aria-label="Send Enquiry Request"
              className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
            >
              Send Enquiry Request
            </button>
          )}
        </div>
      </div>

      <button
        onClick={() => router.push(`${baseUrl}/cart`)}
        className="fixed right-4 bottom-24 bg-blue-600 text-white p-4 rounded-full shadow-2xl hover:bg-blue-700 transition-all z-40 group hover:scale-110 active:scale-95"
      >
        <ShoppingCart className="w-6 h-6" />
        {cartCount > 0 && (
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            {cartCount}
          </div>
        )}
        <div className="absolute bottom-full mb-3 right-0 bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          View Cart
        </div>
      </button>

      <MediaModal
        media={media}
        initialIndex={currentImageIndex}
        isOpen={isMediaModalOpen}
        onClose={closeMediaModal}
      />
    </div>
  );
}
