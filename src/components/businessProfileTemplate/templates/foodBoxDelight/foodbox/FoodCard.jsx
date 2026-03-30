import { Plus, Minus, Info, Clock, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useLocation } from "../context/LocationContext";
import { formatToINR } from "@/utils/price/priceUtil";
import { useState } from "react";

const FoodCard = ({
  item,
  primaryColor = "#f34a16",
  secondaryColor = "#ffb300",
  viewMode = "both",
}) => {
  const { items, addItem, updateQuantity } = useCart();
  const { requireLocation } = useLocation();
  const [showInfo, setShowInfo] = useState(false);

  const cartItem = items.find(
    (i) => (i?.cartItemId || i?.id || i?._id) === (item?.id || item?._id),
  );
  const qty = cartItem?.quantity || 0;

  const product = item;
  const isService = product?.type === "service";

  const hasVariants = product?.variants?.length > 0;
  const selectedVariant =
    product?.variants?.length > 0 ? product.variants?.[0] : null;

  const calculatePriceWithTax = (basePrice) => {
    if (!product?.pricing?.taxApplicable) return basePrice;

    const taxMultiplier = 1 + (product?.pricing?.taxRate || 0) / 100;
    return basePrice * taxMultiplier;
  };

  const getCurrentPrice = () => {
    let basePrice, salePrice;

    if (hasVariants && selectedVariant) {
      basePrice = selectedVariant.basePrice || 0;
      salePrice = selectedVariant.salePrice || basePrice;
    } else if (isService) {
      let pkg = product?.packages?.[0];
      if (!pkg) {
        return { basePrice: 0, salePrice: 0 };
      }

      const preTax = pkg.price || 0;
      const taxMult = product.taxApplicable
        ? 1 + (product.taxRate || 0) / 100
        : 1;

      const originalUnit = preTax * taxMult;
      const discPercent = pkg.discountPercentage || 0;
      const finalUnit = originalUnit * (1 - discPercent / 100);

      basePrice = originalUnit;
      salePrice = finalUnit;
      return { basePrice, salePrice };
    } else {
      basePrice = product?.pricing?.basePrice || product?.price || 0;
      salePrice = product?.pricing?.salePrice || basePrice;
    }

    // Apply tax if applicable
    if (product?.pricing?.taxApplicable) {
      basePrice = calculatePriceWithTax(basePrice);
      salePrice = calculatePriceWithTax(salePrice);
    }

    return { basePrice, salePrice };
  };
  const { basePrice, salePrice } = getCurrentPrice();
  const hasDiscount = salePrice < basePrice;
  const imageClass =
    viewMode === "mobile"
      ? "relative h-36 overflow-hidden"
      : viewMode === "desktop"
        ? "relative h-48 overflow-hidden"
        : "relative h-36 overflow-hidden lg:h-48";
  const contentClass =
    viewMode === "mobile"
      ? "p-3"
      : viewMode === "desktop"
        ? "p-4"
        : "p-3 lg:p-4";
  const titleClass =
    viewMode === "mobile"
      ? "line-clamp-1 text-sm font-semibold leading-tight"
      : viewMode === "desktop"
        ? "line-clamp-1 text-base font-semibold leading-tight"
        : "line-clamp-1 text-sm font-semibold leading-tight lg:text-base";
  const descriptionClass =
    viewMode === "mobile"
      ? "mt-1 line-clamp-2 text-xs text-muted-foreground"
      : viewMode === "desktop"
        ? "mt-1 line-clamp-2 text-sm text-muted-foreground"
        : "mt-1 line-clamp-2 text-xs text-muted-foreground lg:text-sm";
  const priceClass =
    viewMode === "mobile"
      ? "text-base font-bold"
      : viewMode === "desktop"
        ? "text-lg font-bold"
        : "text-base font-bold lg:text-lg";

  return (
    <>
      <div className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg animate-fade-in">
        {/* Image */}
        <div className={imageClass}>
          <img
            src={item?.images?.[0] || item?.image}
            alt={item?.name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          {item?.isBestseller && (
            <span
              style={{ backgroundColor: primaryColor }}
              className="absolute left-2 top-2 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase text-primary-foreground"
            >
              Bestseller
            </span>
          )}
          {hasDiscount && (
            <span className="absolute right-2 top-2 rounded-md bg-success px-2 py-0.5 text-[10px] font-bold text-success-foreground">
              {Math.round((1 - salePrice / basePrice) * 100)}% OFF
            </span>
          )}
          <span
            className={`absolute left-2 bottom-2 flex h-4 w-4 items-center justify-center rounded-sm border ${item?.isVeg ? "border-success" : "border-destructive"}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${item?.isVeg ? "bg-success" : "bg-destructive"}`}
            />
          </span>

          {/* Info icon - from second UI */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowInfo(true);
            }}
            className="absolute right-2 bottom-2 flex h-6 w-6 items-center justify-center rounded-full bg-card/80 backdrop-blur-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Info className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Content */}
        <div className={contentClass}>
          <h3 className={titleClass}>{item?.name}</h3>

          {/* Rating and prep time - from second UI */}
          {/* <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-0.5">
            <Star
              className="h-3 w-3"
              style={{ fill: secondaryColor, color: secondaryColor }}
            />
            {item?.rating || 0}
          </span>
          <span>•</span>
          <span className="flex items-center gap-0.5">
            <Clock className="h-3 w-3" />
            {item?.prepTime}
          </span>
        </div> */}

          <p className={descriptionClass}>{item?.description}</p>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className={priceClass}>{formatToINR(salePrice)}</span>
              {hasDiscount && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatToINR(basePrice)}
                </span>
              )}
            </div>
          </div>

          {/* ADD button - full width from second UI */}
          <div className="mt-2">
            {qty === 0 ? (
              <button
                onClick={() => {
                  if (requireLocation()) addItem(item);
                }}
                style={{
                  borderColor: primaryColor,
                  backgroundColor: `${primaryColor}0d`,
                  color: primaryColor,
                }}
                className="flex w-full items-center justify-center gap-1 rounded-lg border-2 px-3 py-1.5 text-xs font-bold transition-all hover:opacity-90"
              >
                <Plus className="h-3 w-3" /> ADD
              </button>
            ) : (
              <div
                style={{ backgroundColor: primaryColor }}
                className="flex items-center justify-center gap-1 rounded-lg px-1 text-primary-foreground"
              >
                <button
                  onClick={() => updateQuantity(item?.id || item?._id, qty - 1)}
                  className="p-1.5"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="min-w-[20px] text-center text-xs font-bold">
                  {qty}
                </span>
                <button
                  onClick={() => updateQuantity(item?.id || item?._id, qty + 1)}
                  className="p-1.5"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Modal - from second UI */}
      {showInfo && (
        <div
          className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center p-4"
          onClick={() => setShowInfo(false)}
        >
          <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-sm rounded-2xl bg-card shadow-2xl animate-slide-in overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-40">
              <img
                src={item?.images?.[0] || item?.image}
                alt={item?.name}
                className="h-full w-full object-cover"
              />
              <button
                onClick={() => setShowInfo(false)}
                className="absolute right-2 top-2 rounded-full bg-card/80 backdrop-blur-sm p-1"
              >
                <X className="h-4 w-4" />
              </button>
              <span
                className={`absolute left-2 bottom-2 flex h-5 w-5 items-center justify-center rounded-sm border ${item?.isVeg ? "border-success" : "border-destructive"}`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${item?.isVeg ? "bg-success" : "bg-destructive"}`}
                />
              </span>
            </div>
            <div className="p-4 space-y-2">
              <h3 className="text-lg font-display font-bold">{item?.name}</h3>
              {/* <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-0.5">
                <Star 
                  className="h-3 w-3" 
                  style={{ fill: secondaryColor, color: secondaryColor }}
                /> 
                {item?.rating || 0}
              </span>
              <span className="flex items-center gap-0.5">
                <Clock className="h-3 w-3" /> 
                {item?.prepTime}
              </span>
            </div> */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item?.description}
              </p>
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold">
                    {formatToINR(salePrice)}
                  </span>
                  {hasDiscount && (
                    <span className="text-sm text-muted-foreground line-through">
                      {formatToINR(basePrice)}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => {
                    if (requireLocation()) {
                      addItem(item);
                      setShowInfo(false);
                    }
                  }}
                  style={{
                    backgroundColor: primaryColor,
                    color: "white",
                  }}
                  className="flex items-center gap-1 rounded-lg px-4 py-2 text-sm font-bold"
                >
                  <Plus className="h-4 w-4" /> ADD
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FoodCard;
