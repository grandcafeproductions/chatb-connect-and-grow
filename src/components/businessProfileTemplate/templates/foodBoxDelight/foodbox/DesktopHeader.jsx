import { MapPin, Phone, Search, ShoppingCart, User } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "../context/CartContext";
import { useLocation } from "../context/LocationContext";

const DesktopHeader = ({
  searchQuery,
  onSearchChange,
  fixedSections = {},
  baseUrl = "",
  viewMode = "both",
  logo = "",
}) => {
  const { totalItems, totalPrice } = useCart();
  const { location, setLocationModalOpen } = useLocation();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const headerValues = fixedSections?.section?.headerSection?.values || [];

  const getHeaderItem = (key) =>
    headerValues.find((item) => item.key === key) || {};

  const logoText1Item = getHeaderItem("Logo text 1");
  const logoText2Item = getHeaderItem("Logo text 2");
  const logoText1Color = getHeaderItem("Logo text 1 Color").value || "#f34a16";
  const logoText2Color = getHeaderItem("Logo text 2 Color").value || "#ffb300";
  const helpItem = getHeaderItem("Help");
  const logoUrl = logoText1Item.url || logoText2Item.url || `${baseUrl}/`;
  const desktopVisibilityClass =
    viewMode === "desktop"
      ? "block"
      : viewMode === "mobile"
        ? "hidden"
        : "hidden lg:block";

  const openCartSummary = () => {
    const params = new URLSearchParams(searchParams?.toString() || "");
    params.set("chat", "open");
    params.set("source", "cart_summary");
    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <header className={`sticky top-0 z-50 bg-card shadow-md ${desktopVisibilityClass}`}>
      <div className="container mx-auto flex items-center justify-between py-4">
        <div className="flex items-center gap-8">
          <Link href={logoUrl} className="flex items-center gap-1">
            {logo ? (
              <img src={logo} alt="logo" className="h-8 w-8 object-contain" />
            ) : null}
            <span style={{ color: logoText1Color }} className="text-3xl font-display font-bold">
              {logoText1Item.value || "Food"}
            </span>
            <span style={{ color: logoText2Color }} className="text-3xl font-display font-bold">
              {logoText2Item.value || "BOX"}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setLocationModalOpen(true)}
            className="flex items-center gap-2 text-sm text-muted-foreground transition-opacity hover:opacity-80 "
          >
            <MapPin className="h-4 w-4" style={{ color: logoText1Color }} />
            <span className="max-w-[250px] truncate">{location ? location?.address : "Set delivery location"}</span>
          </button>
        </div>

        <div className="mx-8 flex-1 max-w-xl">
          <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-3">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for dishes, restaurants..."
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              className="w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={helpItem.url || "tel:+911234567890"}
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-opacity hover:opacity-80"
          >
            <Phone className="h-4 w-4" style={{ color: logoText1Color }} />
            <span>{helpItem.value || helpItem.label || "Help"}</span>
          </a>

          <button
            type="button"
            className="flex items-center gap-2 text-sm font-medium text-muted-foreground transition-opacity hover:opacity-80"
          >
            <User className="h-4 w-4" />
            <span>Sign In</span>
          </button>

          <button
            type="button"
            onClick={openCartSummary}
            style={{ backgroundColor: logoText1Color }}
            className="relative flex items-center gap-2 rounded-full px-4 py-2.5 text-primary-foreground shadow-lg transition-opacity hover:opacity-90"
          >
            <ShoppingCart className="h-4 w-4" />
            {/* <span className="text-sm font-semibold">₹{totalPrice}</span> */}
            {totalItems > 0 && (
              <span
                style={{ backgroundColor: logoText2Color }}
                className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold text-secondary-foreground"
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default DesktopHeader;
