"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import HorizontalCategories from "./horizontalCategories";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

const Catalogue = ({ catalogue, categories, searchParamsData = {} }) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParamsRO = useSearchParams();
  const scrollRef = useRef(null);
  const containerRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(false);

  const selectedCatalogue = searchParamsData?.catalogue || "";
  const categoriesId = searchParamsData?.category || null;

  // Function to update URL parameters
  const updateUrlParams = useCallback(
    (paramsToUpdate) => {
      const params = new URLSearchParams(searchParamsRO?.toString() || "");

      // Apply updates
      Object.entries(paramsToUpdate).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") {
          params.delete(key);
        } else {
          params.set(key, value);
        }
      });
      params.set("page", String(1));

      // Always use replace to avoid adding to history
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParamsRO]
  );

  // Handle catalogue selection
  const handleCatalogueClick = useCallback(
    async (catalogueItem) => {
      updateUrlParams({
        catalogue:
          catalogueItem.slug == selectedCatalogue
            ? ""
            : catalogueItem.slug || "",
        category: null, // Clear category when catalogue changes
      });
    },
    [updateUrlParams]
  );

  // Handle category selection
  const handleCategorySelect = useCallback(
    (categoryId) => {
      updateUrlParams({
        catalogue: selectedCatalogue, // Keep existing catalogue
        category: categoryId || null, // Clear if empty
      });
    },
    [updateUrlParams]
  );

  // Check scroll position and update arrows
  const checkScrollPosition = useCallback(() => {
    if (!scrollRef.current) return;

    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

    // Show left arrow if scrolled from the start
    setShowLeftArrow(scrollLeft > 0);

    // Show right arrow if not at the end
    setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 10); // 10px buffer
  }, []);

  // Check scroll arrows on mount and resize
  useEffect(() => {
    const handleResize = () => {
      checkScrollPosition();
    };

    // Initial check
    checkScrollPosition();

    // Check after a short delay to ensure images are loaded
    const timeoutId = setTimeout(checkScrollPosition, 300);

    window.addEventListener("resize", handleResize);
    scrollRef.current?.addEventListener("scroll", checkScrollPosition);

    return () => {
      window.removeEventListener("resize", handleResize);
      scrollRef.current?.removeEventListener("scroll", checkScrollPosition);
      clearTimeout(timeoutId);
    };
  }, [catalogue, checkScrollPosition]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.clientWidth * 0.8;
      const newScrollLeft =
        scrollRef.current.scrollLeft +
        (direction === "left" ? -scrollAmount : scrollAmount);

      scrollRef.current.scrollTo({
        left: newScrollLeft,
        behavior: "smooth",
      });

      // Update arrows after scroll
      setTimeout(checkScrollPosition, 300);
    }
  };

  return (
    <div className="w-full z-10 relative" ref={containerRef}>
      {/* Scroll Arrows */}
      <div className="relative w-full mb-2">
        {/* Left Arrow */}
        {showLeftArrow && catalogue.length > 0 && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200 border border-gray-200"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          </button>
        )}

        {/* Right Arrow */}
        {showRightArrow && catalogue.length > 0 && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-white/90 backdrop-blur-sm shadow-lg rounded-full p-2 hover:bg-white hover:scale-110 active:scale-95 transition-all duration-200 border border-gray-200"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5 text-gray-700" />
          </button>
        )}

        {/* Catalogue Items Container */}
        <div
          ref={scrollRef}
          className={`flex gap-4 overflow-x-auto scrollbar-hide scroll-smooth px-2 md:px-4 py-4 relative [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] ${
            catalogue.length < 7 ? "justify-center" : ""
          }`}
        >
          {catalogue.length > 0 ? (
            catalogue.map((item) => (
              <div key={item._id}>
                <button
                  onClick={() => handleCatalogueClick(item)}
                  className={`group relative flex-shrink-0 w-28 sm:w-32 md:w-40 overflow-hidden rounded-xl border-2 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 ${
                    selectedCatalogue === item?.slug
                      ? "bg-blue-50 border-blue-500 shadow-xl shadow-blue-100 scale-105"
                      : "bg-white border-gray-200 hover:shadow-lg hover:scale-105 hover:border-gray-300"
                  }`}
                  aria-pressed={selectedCatalogue === item?.slug}
                >
                  <div className="relative h-24 w-full">
                    <img
                      src={item?.image}
                      alt={item?.name}
                      className="w-full h-full object-cover rounded-lg"
                      loading="lazy"
                    />
                  </div>
                </button>
                <div className="flex justify-center items-center w-28 sm:w-32 md:w-40">
                  <h3 className="text-black font-semibold text-sm sm:text-base leading-tight line-clamp-2 text-center">
                    {item.name}
                  </h3>
                </div>
              </div>
            ))
          ) : (
            // Loading or empty state
            <div className="flex items-center justify-center w-full py-8">
              <p className="text-gray-500">No catalogues available</p>
            </div>
          )}
        </div>
      </div>

      {/* Horizontal Categories */}
      {selectedCatalogue && categories.length > 0 && (
        <HorizontalCategories
          categoriesId={categoriesId}
          categories={categories}
          onCategorySelect={handleCategorySelect}
        />
      )}

      {/* CSS for hiding scrollbar */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Catalogue;
