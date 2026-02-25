import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

// props:
// - categories: [{ _id, name }]
// - categoriesId: currently selected category id (string|null)
// - onCategorySelect: (id|null) => void
// - rtl: optional boolean to render chips right-to-left and invert arrows
const HorizontalCategories = ({
  categories,
  categoriesId,
  onCategorySelect,
  rtl = false,
}) => {
  if (!categories || categories.length === 0) return null;
  const scrollRef = useRef(null);
  const [showArrows, setShowArrows] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const checkOverflow = () => setShowArrows(el.scrollWidth > el.clientWidth);
    checkOverflow();
    window.addEventListener("resize", checkOverflow);
    return () => window.removeEventListener("resize", checkOverflow);
  }, [categories]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.5;
    // If RTL visually, invert scroll direction for natural behavior
    const dir = rtl ? (direction === "left" ? "right" : "left") : direction;
    el.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full self-start z-10 relative">
      {/* Arrows */}
      {showArrows && (
        <button
          onClick={() => scroll("left")}
          className={`hidden md:flex absolute top-1/2 ms-2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-30 hover:bg-gray-100 ${
            rtl ? "right-0" : "left-0"
          }`}
          type="button"
          aria-label={rtl ? "Scroll right" : "Scroll left"}
        >
          {/* In RTL, visually show the opposite chevron for directional sense */}
          {rtl ? (
            <ChevronRight className="h-5 w-5 text-gray-700" />
          ) : (
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          )}
        </button>
      )}

      <div
        ref={scrollRef}
        // For RTL, flip flow with direction: rtl to mirror scroll and chip order
        className={`flex gap-3  justify-start overflow-x-auto scrollbar-hide w-full scroll-smooth px-2  py-2 ${
          rtl ? "direction-rtl" : ""
        }`}
        style={rtl ? { direction: "rtl" } : undefined}
      >
        {categories.map((cat) => {
          const selected = categoriesId === cat._id;
          return (
            <div
              key={cat._id}
              onClick={() => {
                if (!selected) {
                  onCategorySelect?.(cat._id);
                }
              }}
              className={`relative flex-shrink-0 px-3 py-1 cursor-pointer rounded-full text-sm font-medium transition-colors ${
                selected
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-blue-100 text-blue-700 hover:bg-blue-200"
              }`}
            >
              <span className="whitespace-nowrap">{cat.name}</span>

              {/* Clear button when selected */}
              {selected && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onCategorySelect?.(null); // clear selection
                  }}
                  className={`absolute -top-1 -right-1 h-5 w-5 rounded-full flex items-center justify-center bg-white border border-gray-200 shadow hover:bg-gray-50 ${
                    rtl ? "left-auto right-[-0.25rem]" : ""
                  }`}
                  aria-label="Clear category"
                  title="Clear"
                >
                  <X className="h-3.5 w-3.5 text-gray-700" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      {showArrows && (
        <button
          onClick={() => scroll("right")}
          className={`hidden md:flex absolute top-1/2 -translate-y-1/2 bg-white shadow-md rounded-full p-2 z-30 hover:bg-gray-100 ${
            rtl ? "left-0" : "right-0"
          }`}
          type="button"
          aria-label={rtl ? "Scroll left" : "Scroll right"}
        >
          {rtl ? (
            <ChevronLeft className="h-5 w-5 text-gray-700" />
          ) : (
            <ChevronRight className="h-5 w-5 text-gray-700" />
          )}
        </button>
      )}
    </div>
  );
};

export default HorizontalCategories;
