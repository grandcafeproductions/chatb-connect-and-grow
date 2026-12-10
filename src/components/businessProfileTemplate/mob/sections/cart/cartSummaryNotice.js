const CartSummaryNotice = ({
  data,
  isEditMode,
  viewMode,
  updateWebsitePage,
  baseUrl,
  logo,
}) => {
  const shouldShow = (sectionViewMode) => {
    return (
      viewMode === "both" ||
      sectionViewMode === "both" ||
      viewMode === sectionViewMode
    );
  };

  if (!shouldShow(data?.viewMode || "both")) return null;
  const getValue = (key) => {
    const item = data.values.find((value) => value.key === key);
    return item ? item.value : "";
  };

  const message = getValue("Message") || "";
  const color = getValue("Text Color") || "";

  return (
    message && (
      <>
        <p style={{ color: color }} className="text-xs py-2">
          {message}
        </p>
      </>
    )
  );
};

export default CartSummaryNotice;
