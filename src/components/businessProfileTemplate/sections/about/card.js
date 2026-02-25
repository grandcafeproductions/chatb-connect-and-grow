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
  const description =
    data?.values?.find((item) => item.key === "Description")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || description ? (
    <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl transition-shadow">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {icon && (
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              {/* <Icon className="w-6 h-6 text-blue-600" /> */}
              <img src={icon} className="w-6 h-6 text-blue-600 object-contain" alt="Icon" />
            </div>
          )}
        </div>
        <div>
          {title && (
            <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
          )}
          {description && (
            <p className="text-gray-600 leading-relaxed">{description}</p>
          )}
        </div>
      </div>
    </div>
  ) : null;
};

export default Card;
