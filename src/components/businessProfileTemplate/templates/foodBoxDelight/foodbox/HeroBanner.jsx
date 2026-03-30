import { Copy, Edit, Trash2 } from "lucide-react";

const fallbackBanner = "/assets/hero-banner.jpg";

const HeroBanner = ({
  section,
  isEditMode = false,
  onEdit,
  onDuplicate,
  onDelete,
  viewMode = "both",
}) => {
  const values = section?.values || [];
  const getValue = (key) => values.find((item) => item.key === key)?.value || "";

  const backgroundImage = getValue("Background image") || fallbackBanner;
  const title1 = getValue("title 1") || "Craving Something";
  const title1Color = getValue("title 1 colour") || "#ffffff";
  const title2 = getValue("title 2") || "Delicious?";
  const title2Color = getValue("title 2 colour") || "#ffb300";
  const description =
    getValue("description") ||
    "From crispy fried chicken to authentic North Indian curries — order from Food BOX & get delivered in 30 minutes!";
  const descriptionColor = getValue("description colour") || "#fffffc";
  const promoText = getValue("title 3") || "🎉 Use code WELCOME50 for 50% off!";
  const mobileVisibilityClass =
    viewMode === "mobile" ? "block" : viewMode === "desktop" ? "hidden" : "lg:hidden";
  const desktopVisibilityClass =
    viewMode === "desktop" ? "block" : viewMode === "mobile" ? "hidden" : "hidden lg:block";

  return (
    <section className="group relative overflow-hidden">
      {isEditMode && (
        <div className="absolute right-2 top-2 z-20 flex space-x-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <button
            onClick={() => onEdit?.(section._id)}
            className="rounded-md border bg-white p-1.5 text-gray-700 shadow-sm hover:bg-gray-50 hover:text-blue-600"
            title="Edit section"
          >
            <Edit className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDuplicate?.(section._id)}
            className="rounded-md border bg-white p-1.5 text-gray-700 shadow-sm hover:bg-gray-50 hover:text-green-600"
            title="Duplicate section"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={() => onDelete?.(section)}
            className="rounded-md border bg-white p-1.5 text-gray-700 shadow-sm hover:bg-gray-50 hover:text-red-600"
            title="Remove section"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className={`relative h-44 ${mobileVisibilityClass}`}>
        <img
          src={backgroundImage}
          alt={title1 || "Food banner"}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="text-2xl font-display font-black">
            <span style={{ color: title1Color }}>{title1} </span>
            <span style={{ color: title2Color }}>{title2}</span>
          </h1>
          <p className="mt-1 text-xs" style={{ color: descriptionColor }}>
            {description}
          </p>
        </div>
      </div>

      <div className={`relative h-72 ${desktopVisibilityClass}`}>
        <img
          src={backgroundImage}
          alt={title1 || "Food banner"}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto">
            <h1 className="max-w-xl text-5xl font-display font-black leading-tight">
              <span style={{ color: title1Color }}>{title1} </span>
              <span style={{ color: title2Color }}>{title2}</span>
            </h1>
            <p className="mt-3 max-w-md text-lg" style={{ color: descriptionColor }}>
              {description}
            </p>
            {promoText && (
              <div className="mt-4 flex w-fit items-center gap-2 rounded-lg bg-card/20 px-4 py-2 backdrop-blur-sm">
                <span className="text-sm font-semibold text-primary-foreground">
                  {promoText}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
