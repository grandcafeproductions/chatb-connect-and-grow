import { Tag, Copy, Edit, MoreVertical } from "lucide-react";
// import { toast } from "sonner";

const OfferBanner = ({
  primaryColor = "#f34a16",
  secondaryColor = "#ffb300",
  title = "",
  offerCards = [],
  isEditMode = false,
  onEditTitle,
  onEditCard,
  viewMode = "both",
}) => {
  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    // toast.success(`Code ${code} copied!`);
  };

  const renderCards = offerCards.map((section) => {
    const values = section?.values || [];
    const getValue = (key) =>
      values.find((item) => item.key === key)?.value || "";

    return {
      id: section._id,
      title: getValue("Title 1") || "",
      subtitle: getValue("Title 2") || "",
      code: getValue("Code") || "",
      background: getValue("background color"),
    };
  });

  const sectionSpacingClass =
    viewMode === "mobile" ? "p-4 " : viewMode === "desktop" ? "py-6" : "py-4 lg:py-6";
  const titleClass =
    viewMode === "mobile"
      ? "mb-3 flex items-center gap-2 text-lg font-display font-bold"
      : viewMode === "desktop"
        ? "mb-3 flex items-center gap-2 text-xl font-display font-bold"
        : "mb-3 flex items-center gap-2 text-lg font-display font-bold lg:text-xl";
  const cardsWrapperClass =
    viewMode === "mobile"
      ? "flex gap-3 overflow-x-auto scrollbar-hide pb-2"
      : viewMode === "desktop"
        ? "grid grid-cols-3 gap-4"
        : "flex gap-3 overflow-x-auto scrollbar-hide pb-2 lg:grid lg:grid-cols-3 lg:gap-4";
  const cardClass =
    viewMode === "mobile"
      ? "group/card relative min-w-[260px] flex-shrink-0 rounded-xl p-4 text-primary-foreground"
      : "group/card relative rounded-xl p-4 text-primary-foreground";
  const cardTitleClass =
    viewMode === "mobile"
      ? "text-xl font-display font-black"
      : viewMode === "desktop"
        ? "text-2xl font-display font-black"
        : "text-xl font-display font-black lg:text-2xl";

  return (
    <section className={`group relative ${sectionSpacingClass}`}>
      <div className="md:container mx-auto">
        {isEditMode && onEditTitle && (
          <div className="absolute right-2 top-2 z-20">
            <div className="group/edit relative flex items-center">
              <button
                onClick={() => onEditTitle?.()}
                className="translate-x-2 rounded-md border border-gray-200 bg-white p-1.5 text-gray-700 opacity-0 shadow-sm transition-all duration-200 hover:bg-gray-50 hover:text-blue-600 group-hover:translate-x-0 group-hover:opacity-100"
                title="Edit section"
              >
                <Edit className="h-4 w-4" />
              </button>
              <div className="rounded-full bg-blue-100 p-1 transition-all duration-200 group-hover:scale-0 group-hover:opacity-0">
                <MoreVertical className="h-3 w-3 text-blue-600" />
              </div>
            </div>
          </div>
        )}
        {title && (
          <h2 className={titleClass}>
            <Tag className="h-5 w-5" style={{ color: primaryColor }} />
            {title}
          </h2>
        )}
        <div className={cardsWrapperClass}>
          {renderCards.map((offer) => (
            <div
              key={offer.id}
              style={{
                background: offer.background,
              }}
              className={cardClass}
            >
              {isEditMode && onEditCard && (
                <button
                  onClick={() => onEditCard?.(offer.id)}
                  className="absolute right-2 top-2 rounded-md bg-white/90 p-1.5 text-gray-700 opacity-0 shadow-sm transition-all duration-200 hover:bg-white hover:text-blue-600 group-hover/card:opacity-100"
                  title="Edit offer card"
                >
                  <Edit className="h-4 w-4" />
                </button>
              )}
              <p className={cardTitleClass}>
                {offer.title}
              </p>
              <p className="mt-1 text-sm opacity-90">{offer.subtitle}</p>
              {offer.code && (
                <button
                  onClick={() => copyCode(offer.code)}
                  className="mt-3 flex items-center gap-2 rounded-md bg-card/20 px-3 py-1.5 text-xs font-semibold backdrop-blur-sm transition-all hover:bg-card/30"
                >
                  <span>{offer.code}</span>
                  <Copy className="h-3 w-3" />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;
