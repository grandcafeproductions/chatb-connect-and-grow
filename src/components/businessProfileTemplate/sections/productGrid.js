"use client";
import React, { useEffect, useRef, useState, useCallback } from "react";
import { ProductCard } from "../components/productCard";
import { useRouter, useSearchParams } from "next/navigation";
import { useCart } from "../context/v1CartContext";

export function ProductGrid({ baseUrl = "", products, totalPages }) {
  const { cart, addToCart, removeFromCart, updateCartItem } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(
    Number(searchParams.get("page")) || 1
  );
  const [allProducts, setAllProducts] = useState(products || []);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const observerTarget = useRef(null);

  useEffect(() => {
    // When page changes manually (not via infinite scroll), replace all products
    const page = Number(searchParams.get("page")) || 1;
    if (page === 1) {
      // If going to page 1 or previous page, replace all products
      setAllProducts([...products]);
      setIsLoading(false);
    } else {
      // If loading next page via infinite scroll, append unique products
      setAllProducts((prev) => {
        if (!prev || prev.length === 0) return [...products];

        const existingIds = new Set(prev.map((item) => item._id));
        const newProducts = products.filter(
          (item) => !existingIds.has(item._id)
        );

        return newProducts.length > 0 ? [...prev, ...newProducts] : prev;
      });
      setIsLoading(false);
    }
    setCurrentPage(page);
  }, [products, searchParams]);

  // Update hasMore based on current page and total pages
  useEffect(() => {
    if (products && products.length > 0) {
      setHasMore(currentPage < totalPages);
    }
  }, [currentPage, totalPages, products]);

  const handlePageChange = useCallback(
    (page) => {
      if (isLoading) return;
      setIsLoading(true);
      const params = new URLSearchParams(searchParams.toString());
      params.set("page", String(page));
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams, currentPage]
  );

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

    const currentPath = window.location.pathname;
    const params = new URLSearchParams(searchParams.toString());
    params.set("chat", "open");
    params.set("source", "direct_buy");
    const newUrl = `${currentPath}?${params.toString()}`;
    router.push(newUrl);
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

  // Intersection Observer for auto pagination
  useEffect(() => {
    if (!hasMore || isLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !isLoading) {
          // Load next page
          if (currentPage < totalPages) {
            handlePageChange(currentPage + 1);
          }
        }
      },
      {
        threshold: 0.1,
        rootMargin: "100px",
      }
    );

    const currentTarget = observerTarget.current;
    if (currentTarget) {
      observer.observe(currentTarget);
    }

    return () => {
      if (currentTarget) {
        observer.unobserve(currentTarget);
      }
    };
  }, [hasMore, isLoading, handlePageChange]);

  // Show loading state
  if (isLoading && allProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
        <p className="text-gray-600 mt-2">Loading products...</p>
      </div>
    );
  }

  if (!allProducts || allProducts.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-gray-500 text-lg mb-2">No products found</div>
        <div className="text-gray-400">
          Try adjusting your search or category filter
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {allProducts.map((product) => (
          <ProductCard
            key={product?._id}
            cart={cart}
            product={product}
            onAddToCart={addToCart}
            onUpdateQuantity={updateCartItem}
            onRemoveFromCart={removeFromCart}
            onBuyNow={onBuyNow}
            handleSendEnquiryRequest={handleSendEnquiryRequest}
            baseUrl={baseUrl}
          />
        ))}
      </div>

      {/* Auto Pagination Trigger */}
      <div
        ref={observerTarget}
        className="h-20 flex justify-center items-center"
      >
        {isLoading && hasMore && (
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
            <p className="text-gray-600 mt-2">Loading more products...</p>
          </div>
        )}
      </div>
    </>
  );
}
