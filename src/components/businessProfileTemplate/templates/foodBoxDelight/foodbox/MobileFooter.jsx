import {
  Home,
  MessageCircle,
  Search,
  ShoppingCart,
  Tag,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCart } from "../context/CartContext";

const getIconForMenu = (label = "", url = "") => {
  const normalized = `${label} ${url}`.toLowerCase();

  if (normalized.includes("home") || url === "/") return Home;
  if (normalized.includes("service")) return Search;
  if (normalized.includes("chat")) return MessageCircle;
  if (normalized.includes("offer")) return Tag;
  if (normalized.includes("account")) return User;
  if (normalized.includes("cart")) return ShoppingCart;

  return Home;
};

const MobileFooter = ({
  fixedSections = {},
  baseUrl = "",
  primaryColor = "#f34a16",
  viewMode = "both",
}) => {
  const footerValues = fixedSections?.section?.mobFooterSection?.values || [];
  const { totalItems } = useCart();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const menuItems = footerValues.filter((item) => item.key === "Menue");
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
    router.push(`${pathname}/chat?${params.toString()}`);
  };

  return (
    <nav
      className={`fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card shadow-[0_-4px_20px_rgba(0,0,0,0.08)] ${mobileVisibilityClass}`}
    >
      <div className="flex items-center justify-around py-2">
        {menuItems.map((item, index) => {
          const Icon = getIconForMenu(item?.value, item?.url);
          const isCartItem =
            item?.url === "/cart" || item?.value?.toLowerCase() === "cart";

          if (isCartItem) {
            return (
              <button
                type="button"
                key={`${item?.value}-${index}`}
                onClick={openCartSummary}
                className="relative flex flex-col items-center gap-0.5 px-3 py-1 text-muted-foreground"
              >
                <ShoppingCart className="h-5 w-5" />
                <span className="text-[10px] font-medium">{item?.value || "Cart"}</span>
                {totalItems > 0 ? (
                  <span
                    style={{ backgroundColor: primaryColor }}
                    className="absolute -right-0.5 top-0 flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-bold text-primary-foreground"
                  >
                    {totalItems}
                  </span>
                ) : null}
              </button>
            );
          }

          return (
            <Link
              key={`${item?.value}-${index}`}
              href={`${baseUrl}${item?.url || "#"}`}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 ${index === 0 ? "" : "text-muted-foreground"}`}
              style={index === 0 ? { color: primaryColor } : undefined}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px] font-medium">{item?.value}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileFooter;
