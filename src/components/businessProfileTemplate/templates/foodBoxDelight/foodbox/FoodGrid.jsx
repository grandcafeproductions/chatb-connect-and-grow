import { Edit, MoreVertical } from "lucide-react";
import FoodCard from "./FoodCard";

const FoodGrid = ({
  items,
  title,
  primaryColor = "#f34a16",
  secondaryColor = "#ffb300",
  isEditMode = false,
  onEdit,
  viewMode = "both",
}) => (
  <section
    className={`group relative ${
      viewMode === "mobile"
        ? "p-4"
        : viewMode === "desktop"
          ? "py-6"
          : "py-4 lg:py-6"
    }`}
  >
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
      <h2
        className={`mb-4 font-display font-bold ${
          viewMode === "mobile"
            ? "text-lg"
            : viewMode === "desktop"
              ? "text-2xl"
              : "text-lg lg:text-2xl"
        }`}
      >
        {title}
      </h2>
      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="mt-2 text-muted-foreground">No items found. Try a different search!</p>
        </div>
      ) : (
        <div
          className={`grid ${
            viewMode === "mobile"
              ? "grid-cols-2 gap-3"
              : viewMode === "desktop"
                ? "grid-cols-4 gap-5"
                : "grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5"
          }`}
        >
          {items.map(item => (
            <FoodCard
              key={item?._id}
              item={item}
              primaryColor={primaryColor}
              secondaryColor={secondaryColor}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}
    </div>
  </section>
);

export default FoodGrid;
