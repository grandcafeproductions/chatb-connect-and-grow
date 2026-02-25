const NoticeSection = ({ data, viewMode = "both", colorPalette = {} }) => {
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
  const backgroundColor =
    data?.values?.find((item) => item.key === "Background Color")?.value || "";
  const icon  = data?.values?.find((item) => item.key === "Icon")?.value || "";
  const title = data?.values?.find((item) => item.key === "Title")?.value || "";
  const description =
    data?.values?.find((item) => item.key === "Description")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || description ? (
    <>
      <div
        className="p-6"
        style={{
          background: backgroundColor
            ? `${backgroundColor}`
            : "linear-gradient(to right, #2563eb, #1d4ed8)",
        }}
      >
        <div className="flex items-start space-x-3 text-white">
          {icon && (
            <img
              src={icon}
              alt="icon"
              className="w-6 h-6 object-contain flex-shrink-0 mt-1"
            />
          )}
          <div>
            {title && <h2 className="text-xl font-bold mb-2">{title}</h2>}
            <p className="text-blue-100">{description}</p>
          </div>
        </div>
      </div>
    </>
  ) : null;
};

export default NoticeSection;
