const FlashSale = ({
  data,
  viewMode,
}) => {
  const shouldShow = (sectionViewMode) => {
    return (
      viewMode === "both" ||
      sectionViewMode === "both" ||
      viewMode === sectionViewMode
    );
  };

  if (!shouldShow(data?.viewMode || "both")) return null;

  // Extract values from the data object
  const getValue = (key) => {
    const item = data.values.find((value) => value.key === key);
    return item ? item.value : "";
  };

  const sectionTitle = getValue("SectionTitle") || "";
  const title1 = getValue("Title 1") || "";
  const title2 = getValue("Title 2") || "";
  const title3 = getValue("Title 3") || "";
  const title4 = getValue("Title 4") || "";
  const bgColor = getValue("Background Color") || "";
  const borderColor = getValue("Border Color") || "";
  const textColor1 = getValue("Text Color 1") || "";
  const textColor2 = getValue("Text Color 2") || "";
  const hasContent = sectionTitle || title1 || title2 || title3 || title4;

  if (!hasContent) return null;

  return (
    <>
      <div className="px-4 mt-6">
        <h3 className="text-lg font-semibold mb-4">{sectionTitle}</h3>
        <div
          className="rounded-xl p-4 border"
          style={{
            backgroundColor: bgColor,
            borderColor: borderColor,
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              {title1 && (
                <h4 className="font-semibold" style={{ color: textColor1 }}>
                  {title1}
                </h4>
              )}
              {title2 && (
                <p className="text-sm" style={{ color: textColor2 }}>
                  {title2}
                </p>
              )}
            </div>
            <div className="text-right">
              {title3 && (
                <div className="flex items-center space-x-1 justify-end">
                  <span className="text-sm font-medium">{title3}</span>
                </div>
              )}
              {title4 && (
                <div className="font-bold" style={{ color: textColor1 }}>
                  {title4}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FlashSale;
