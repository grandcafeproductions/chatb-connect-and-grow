const Card = ({ data, viewMode = "both", colorPalette = {} }) => {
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

  // Extract content from section data
  const icon = data?.values?.find((item) => item.key === "Icon")?.value || "";
  const title = data?.values?.find((item) => item.key === "Title")?.value || "";
  const subTitle =
    data?.values?.find((item) => item.key === "Sub Title")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || subTitle ? (
    <div
      className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow"
    >
      {icon && (
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <img
            src={icon}
            className="w-8 h-8 text-blue-600 object-contain"
            alt="Icon"
          />
        </div>
      )}
      {title && (
        <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      )}
      <div className="text-sm text-gray-700">{subTitle}</div>
    </div>
  ) : null;
};

export default Card;
