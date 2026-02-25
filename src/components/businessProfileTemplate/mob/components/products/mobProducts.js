"use client";
import React, { useState, useEffect, useCallback } from "react";
import { ArrowLeft, Filter, Share, ShoppingCart } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { ProductCard } from "../home/productCard";
import { FilterModal } from "./filterModal";
import { safeBack } from "@/utils/navigation/navigation";
import { useCart } from "@/components/businessProfileTemplate/context/v1CartContext";

const MobProducts = ({
  pageDetails,
  baseUrl = "",
  // Server-fetched data
  catalogueCategories = [],
  products: initialProducts = [],
  totalPages: initialTotalPages = 1,
  currentPage: initialCurrentPage = 1,
  maxPrice: initialMaxPrice = 200000,
  // Current filter values
  sortBy: initialSortBy = "name",
  priceRange: initialPriceRange = [0, 200000],
  filters: initialFilters = {
    inStockOnly: false,
    freeShipping: false,
    onSale: false,
    minRating: 0,
  },
  catalogueName = "",
}) => {
  const { cartCount, cart, addToCart, removeFromCart, updateCartItem } =
    useCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Local state for UI
  const [loading, setLoading] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);

  // Use server-fetched data as initial state
  const [products, setProducts] = useState(initialProducts);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [currentPage, setCurrentPage] = useState(initialCurrentPage);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [selectedCatalogueCategory, setSelectedCatalogueCategory] = useState();

  // Filter state
  const [sortBy, setSortBy] = useState(initialSortBy);
  const [priceRange, setPriceRange] = useState(initialPriceRange);
  const [filters, setFilters] = useState(initialFilters);

  useEffect(() => {
    // When page changes manually (not via infinite scroll), replace all products
    const page = Number(searchParams.get("page")) || 1;
    if (page === 1) {
      // If going to page 1 or previous page, replace all products
      setProducts([...initialProducts]);
      setLoading(false);
    } else {
      // If loading next page via infinite scroll, append unique products
      setProducts((prev) => {
        if (!prev || prev.length === 0) return [...initialProducts];

        const existingIds = new Set(prev.map((item) => item._id));
        const newProducts = initialProducts.filter(
          (item) => !existingIds.has(item._id)
        );

        return newProducts.length > 0 ? [...prev, ...newProducts] : prev;
      });
      setLoading(false);
    }
    setCurrentPage(page);
  }, [initialProducts, searchParams]);

  // Update URL parameters function
  const updateUrlParams = useCallback(
    (newParams) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(newParams).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });

      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  // Handle catalogue change
  const onCategoryClick = useCallback(
    (category) => {
      setSelectedCatalogueCategory(
        category?._id === selectedCatalogueCategory?._id ? null : category
      );
      // Reset to page 1 and clear filters when changing catalogue
      updateUrlParams({
        category:
          category?._id === selectedCatalogueCategory?._id
            ? null
            : category?._id,
        page: 1,
        sort: null,
        price: null,
        inStock: null,
        freeShipping: null,
        onSale: null,
        rating: null,
      });
    },
    [selectedCatalogueCategory, updateUrlParams]
  );

  // Handle filter changes
  const handleApplyFilters = useCallback(
    (newFilters) => {
      const urlParams = {
        page: 1, // Reset to page 1 when filters change
      };

      // Add sort parameter if not default
      if (newFilters.sortBy && newFilters.sortBy !== "name") {
        urlParams.sort = newFilters.sortBy;
      }

      // Add price range if not default
      if (
        newFilters.priceRange &&
        (newFilters.priceRange[0] !== 0 ||
          newFilters.priceRange[1] !== initialMaxPrice)
      ) {
        urlParams.price = `${newFilters.priceRange[0]}-${newFilters.priceRange[1]}`;
      }

      // Add boolean filters if true
      if (newFilters.inStockOnly) {
        urlParams.inStock = "true";
      }
      if (newFilters.freeShipping) {
        urlParams.freeShipping = "true";
      }
      if (newFilters.onSale) {
        urlParams.onSale = "true";
      }

      // Add rating if > 0
      if (newFilters.minRating && newFilters.minRating > 0) {
        urlParams.rating = newFilters.minRating.toString();
      }

      updateUrlParams(urlParams);
      setShowFilterModal(false);
    },
    [initialMaxPrice, updateUrlParams]
  );

  // Handle sort change
  const handleSortChange = useCallback(
    (newSortBy) => {
      setSortBy(newSortBy);
      updateUrlParams({
        sort: newSortBy !== "name" ? newSortBy : null,
        page: 1, // Reset to page 1
      });
    },
    [updateUrlParams]
  );

  // Handle page change
  const handlePageChange = useCallback(
    (page) => {
      setCurrentPage(page);
      updateUrlParams({ page: page.toString() });
    },
    [updateUrlParams]
  );

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + document.documentElement.scrollTop >=
          document.documentElement.offsetHeight - 100 &&
        !loading &&
        currentPage < totalPages
      ) {
        setLoading(true);
        handlePageChange(currentPage + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, currentPage, totalPages, handlePageChange]);

  // When page changes via URL, reset products and load new ones
  useEffect(() => {
    // setProducts(initialProducts);
    setTotalPages(initialTotalPages);
    // setCurrentPage(initialCurrentPage);
    setMaxPrice(initialMaxPrice);
    setSortBy(initialSortBy);
    setPriceRange(initialPriceRange);
    setFilters(initialFilters);
  }, [
    initialTotalPages,
    initialMaxPrice,
    initialSortBy,
    initialPriceRange,
    initialFilters,
  ]);

  const onBack = () => {
    safeBack(router, baseUrl);
  };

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
    router.push(`${baseUrl}/chat?source=direct_buy`);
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
    router.push(`${baseUrl}/chat?source=send_enquiry_request`);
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

  const ProductSkeleton = () => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col h-full animate-pulse">
      <div className="relative aspect-square w-full bg-gray-200"></div>
      <div className="p-3 flex flex-col flex-grow">
        <div className="h-4 bg-gray-200 rounded mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="flex justify-between items-center mt-auto">
          <div className="h-4 bg-gray-200 rounded w-1/3"></div>
          <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={onBack}
              className="p-2 -ml-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 text-gray-700" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 line-clamp-1">
              {selectedCatalogueCategory?.name || catalogueName || "Products"}
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilterModal(true)}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Filter className="h-5 w-5 text-gray-700" />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <Share className="h-5 w-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Slider */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex space-x-3 overflow-x-auto scrollbar-hide pb-1">
          {catalogueCategories.map((cat) => (
            <button
              key={cat?._id}
              onClick={() => onCategoryClick(cat)}
              className={`flex-shrink-0 flex items-center space-x-2 px-4 py-2 rounded-full border ${
                cat?._id === selectedCatalogueCategory?._id
                  ? "border-blue-600 bg-blue-50 text-blue-600"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              } transition-colors`}
            >
              {cat.image && (
                <img
                  src={cat.image || ""}
                  alt={cat.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
              )}
              <span className="text-sm font-medium whitespace-nowrap">
                {cat.name}
              </span>
            </button>
          ))}
        </div>
      </div>

      <FilterModal
        isOpen={showFilterModal}
        onClose={() => setShowFilterModal(false)}
        sortBy={sortBy}
        setSortBy={handleSortChange}
        priceRange={priceRange}
        setPriceRange={(range) => setPriceRange(range)}
        filters={filters}
        setFilters={(newFilters) => setFilters(newFilters)}
        maxPrice={maxPrice}
        onApplyFilters={() =>
          handleApplyFilters({
            sortBy,
            priceRange,
            ...filters,
          })
        }
      />

      {/* Active Filters Display */}
      {(sortBy !== "name" ||
        (priceRange[0] !== 0 && priceRange[1] !== initialMaxPrice)) && (
        <div className="bg-blue-50 border-b border-blue-100 px-4 py-2">
          <div className="flex items-center space-x-2 text-sm flex-wrap gap-2">
            <span className="text-blue-800 font-medium">Active filters:</span>
            {sortBy !== "name" && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                Sort:{" "}
                {sortBy === "price-low"
                  ? "Price Low to High"
                  : sortBy === "price-high"
                  ? "Price High to Low"
                  : "Name"}
              </span>
            )}
            {priceRange[0] !== 0 && priceRange[1] !== initialMaxPrice && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                ₹{priceRange[0]} - ₹{priceRange[1]}
              </span>
            )}
            {filters.inStockOnly && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                In Stock Only
              </span>
            )}
            {filters.freeShipping && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                Free Shipping
              </span>
            )}
            {filters.onSale && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                On Sale
              </span>
            )}
            {filters.minRating > 0 && (
              <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                {filters.minRating}+ Stars
              </span>
            )}
          </div>
        </div>
      )}

      {/* Products Grid */}
      <div className="px-4 py-4">
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12">
            <div className="text-gray-400 text-lg mb-2">No products found</div>
            <p className="text-gray-500 text-sm text-center">
              Try adjusting your filters or browse other categories
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              {products.map((product) => (
                <div key={product?._id}>
                  <ProductCard
                    product={product}
                    cart={cart}
                    onAddToCart={addToCart}
                    onUpdateQuantity={updateCartItem}
                    onRemoveFromCart={removeFromCart}
                    onBuyNow={onBuyNow}
                    handleSendEnquiryRequest={handleSendEnquiryRequest}
                    baseUrl={baseUrl}
                  />
                </div>
              ))}
            </div>

            {/* Loading Indicator */}
            {loading && (
              <div className="grid grid-cols-2 gap-3 mt-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <ProductSkeleton key={`skeleton-${index}`} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
      {cartCount > 0 && (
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
      )}
    </div>
  );
};

export default MobProducts;
