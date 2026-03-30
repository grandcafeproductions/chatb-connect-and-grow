import { MapPin, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "../context/CartContext";
import { useLocation } from "../context/LocationContext";

const MobileHeader = ({
  searchQuery,
  onSearchChange,
  fixedSections = {},
  baseUrl = "",
  viewMode = "both",
  logo = "",
}) => {
  const { totalItems } = useCart();
  const { location, setLocationModalOpen } = useLocation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const headerValues = fixedSections?.section?.headerSection?.values || [];

  const getHeaderItem = (key) =>
    headerValues.find((item) => item.key === key) || {};

  const logoText1Item = getHeaderItem("Logo text 1");
  const logoText2Item = getHeaderItem("Logo text 2");
  const primaryColor = getHeaderItem("Logo text 1 Color").value || "#f34a16";
  const secondaryColor = getHeaderItem("Logo text 2 Color").value || "#ffb300";
  const logoUrl = logoText1Item.url || logoText2Item.url || `${baseUrl}/`;
  const mobileVisibilityClass =
    viewMode === "mobile"
      ? "block"
      : viewMode === "desktop"
        ? "hidden"
        : "lg:hidden";

  const openCartSummary = () => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("chat", "open");
    params.set("source", "cart_summary");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <header
      className={`sticky top-0 z-50 bg-card shadow-md ${mobileVisibilityClass}`}
    >
      <div className="flex items-center justify-between px-4 py-3">
        <Link href={logoUrl} className="flex items-center gap-2">
          {logo && (
            <img src={logo} alt="logo" className="h-8 w-8 object-contain" />
          )}
          <span
            style={{ color: primaryColor }}
            className="text-2xl font-display font-bold"
          >
            {logoText1Item.value || "Food"}
          </span>
          <span
            style={{ color: secondaryColor }}
            className="text-2xl font-display font-bold"
          >
            {logoText2Item.value || "BOX"}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            className="flex items-center gap-1 text-xs text-muted-foreground"
          >
            <MapPin style={{ color: primaryColor }} className="h-3 w-3" />
            <span className="max-w-[120px] truncate">
              {location ? location.address : "Set location"}
            </span>
          </button>

          <button
            type="button"
            onClick={openCartSummary}
            style={{ backgroundColor: primaryColor }}
            className="relative ml-2 rounded-full p-2 text-primary-foreground"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalItems > 0 && (
              <span
                style={{ backgroundColor: secondaryColor }}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-secondary-foreground"
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for dishes..."
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
      </div>
    </header>
  );
};

export default MobileHeader;
