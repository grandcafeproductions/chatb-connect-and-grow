const ShopByCategory = ({ data, viewMode = "both", colorPalette = {} }) => {
  // Default color palette
  const colors = {
    primary: "#dc2626", // red-600
    secondary: "#fbbf24", // amber-400
    accent: "#059669", // emerald-600
    background: "#ffffff", // white
    cardBackground: "#ffffff", // white
    text: "#1f2937", // gray-800
    secondaryText: "#4b5563", // gray-600
    gradientFrom: "#f9fafb", // gray-50
    gradientTo: "#ffffff", // white
    ...colorPalette, // Override with passed palette
  };

  // Check if section should be visible based on viewMode
  const shouldShow = (sectionViewMode) => {
    return (
      viewMode === "both" ||
      sectionViewMode === "both" ||
      viewMode === sectionViewMode
    );
  };

  // Early return if section shouldn't be shown in current viewMode
  if (!shouldShow(data?.viewMode || "both")) return null;

  const title = data?.values?.find((item) => item?.key === "Title")?.value || "";

  return (
    title && (
      <div className="px-4 mt-5">
        <h3 className="text-lg font-semibold">{title}</h3>
      </div>
    )
  );
};

export default ShopByCategory;
