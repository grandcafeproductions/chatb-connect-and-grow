const AboutUsHeader = ({ data, viewMode = "both", colorPalette = {} }) => {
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
  const title = data?.values?.find((item) => item.key === "Title")?.value || "";
  const subTitle =
    data?.values?.find((item) => item.key === "Sub Title")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || subTitle ? (
    <>
      <div className="text-center mb-16">
        {title && (
          <h1 className={`${viewMode === "mobile" ? "text-4xl" : "text-5xl "} font-bold text-gray-900 mb-4`}>
            {title || ""}
          </h1>
        )}
        {subTitle && (
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {subTitle || ""}{" "}
          </p>
        )}
      </div>
    </>
  ) : null;
};

export default AboutUsHeader;
