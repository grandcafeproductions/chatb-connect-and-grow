const JoinUsOnOurJourney = ({ data, viewMode = "both", colorPalette = {} }) => {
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
  const description =
    data?.values?.find((item) => item.key === "Description")?.value || "";

  // Determine what to show based on viewMode
  const showDesktopNav = viewMode === "both" || viewMode === "desktop";
  const showMobileNav = viewMode === "both" || viewMode === "mobile";

  return title || description ? (
    <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-xl p-8 md:p-12 text-center text-white">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
        {description}
      </p>
    </div>
  ) : null;
};

export default JoinUsOnOurJourney;
