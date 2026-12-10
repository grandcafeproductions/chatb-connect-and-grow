const ContentSection = ({ data, viewMode = "both", colorPalette = {} }) => {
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
  const borderColor =
    data?.values?.find((item) => item.key === "Border Color")?.value || "";
  const title = data?.values?.find((item) => item.key === "Title")?.value || "";
  const description =
    data?.values?.find((item) => item.key === "Description")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || description ? (
    <>
      <div
        className="border-l-4 pl-6 py-2"
        style={{
          borderColor: borderColor ? `${borderColor}` : "",
        }}
        //  className="border-l-4 border-blue-600 pl-6 py-2"
      >
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-700 leading-relaxed">{description}</p>
      </div>
    </>
  ) : null;
};

export default ContentSection;
