import { useEffect, useRef } from "react";
import { Edit, MoreVertical } from "lucide-react";

const CategoryFilter = ({
  catalogue = [],
  active,
  onSelect,
  primaryColor = "#f34a16",
  title = "What's on your mind?",
  isEditMode = false,
  onEdit,
  viewMode = "both",
}) => {
  const scrollRef = useRef(null);
  const itemRefs = useRef({});

  useEffect(() => {
    const activeItem = itemRefs.current[active];
    if (activeItem) {
      activeItem.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [active]);

  const handleWheelScroll = (event) => {
    const container = scrollRef.current;
    if (!container) return;

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      container.scrollLeft += event.deltaY;
    }
  };

  const sectionSpacingClass =
    viewMode === "mobile" ? "p-4" : viewMode === "desktop" ? "py-6" : "py-4 lg:py-6";
  const titleClass =
    viewMode === "mobile"
      ? "mb-3 text-lg font-display font-bold"
      : viewMode === "desktop"
        ? "mb-3 text-xl font-display font-bold"
        : "mb-3 text-lg font-display font-bold lg:text-xl";
  const listClass =
    viewMode === "mobile"
      ? "flex gap-2 overflow-x-auto scroll-smooth scrollbar-hide pb-2"
      : viewMode === "desktop"
        ? "flex flex-wrap gap-2 pb-2"
        : "flex gap-2 overflow-x-auto scroll-smooth scrollbar-hide pb-2 lg:flex-nowrap";

  return (
    <section className={`group relative ${sectionSpacingClass}`}>
      <div className="md:container mx-auto">
        {isEditMode && onEdit && (
          <div className="absolute right-2 top-2 z-20">
            <div className="relative flex items-center">
              <button
                onClick={() => onEdit?.()}
                className="translate-x-2 rounded-md border border-gray-200 bg-white p-1.5 text-gray-700 opacity-0 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:text-blue-600 group-hover:translate-x-0 group-hover:opacity-100"
                title="Edit section"
              >
                <Edit className="h-4 w-4" />
              </button>
              <div className="rounded-full bg-blue-100 p-1 transition-all duration-200 group-hover:scale-0 group-hover:opacity-0">
                <MoreVertical className="h-3 w-3 text-blue-600" />
              </div>
            </div>
          </div>
        )}
        {title && (
          <h2 className={titleClass}>
            {title}
          </h2>
        )}
        <div
          ref={scrollRef}
          onWheel={handleWheelScroll}
          className={listClass}
        >
          <button
            ref={(node) => {
              itemRefs.current.all = node;
            }}
            onClick={() => onSelect("all")}
            style={
              active === "all"
                ? { backgroundColor: primaryColor, color: "#ffffff" }
                : { borderColor: primaryColor }
            }
            className={`flex flex-shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
              active === "all"
                ? "shadow-md"
                : "bg-card text-foreground hover:opacity-80"
            }`}
          >
            <span>All</span>
          </button>
          {catalogue.map((cat) => (
            <button
              key={cat?._id}
              ref={(node) => {
                itemRefs.current[cat?._id] = node;
              }}
              onClick={() => onSelect(cat?._id)}
              style={
                active === cat?._id
                  ? { backgroundColor: primaryColor, color: "#ffffff" }
                  : { borderColor: primaryColor }
              }
              className={`flex flex-shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all ${
                active === cat?._id
                  ? "shadow-md"
                  : "bg-card text-foreground hover:opacity-80"
              }`}
            >
              <img
                src={cat?.image}
                alt={cat?.name}
                className="h-6 w-6 flex-shrink-0 object-contain"
              />
              <span className="whitespace-nowrap">{cat?.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryFilter;
