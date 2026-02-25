const HeaderSection = ({
  data,
  viewMode = "both",
  colorPalette = {},
}) => {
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
    <>
      <div className="text-center mb-12">
        <div className="flex justify-center mb-4">
          {icon && (
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <img src={icon} alt="icon" className="w-8 h-8 object-contain" />
            </div>
          )}
        </div>
        {title && (
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {title || ""}
          </h1>
        )}
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          {subTitle || ""}
        </p>
      </div>
    </>
  ) : null;
};

export default HeaderSection;
