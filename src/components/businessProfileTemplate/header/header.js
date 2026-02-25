"use client";
import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { socket } from "@/socket";
import { customerLogoutApi } from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { useCart } from "../context/v1CartContext";
import LocationSelector from "@/components/locationSelector/locationSelector";

const Header = ({
  fixedSections = {},
  viewMode = "both",
  baseUrl = "",
  logo = "",
  pageDetails = null,
}) => {
  const { section = {} } = fixedSections;
  const headerData = section?.headerSection || {};
  const {
    cartCount: cartItemCount,
    customerAuthData,
    setCustomerAuthData,
  } = useCart(); // Access cartCount from context

  const [menuOpen, setMenuOpen] = useState(false);

  const searchParams = useSearchParams();
  const slug = searchParams.get("slug");
  const path = searchParams.get("path");
  const pathname = usePathname();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("search") || "",
  );

  let currentPath = "";
  if (slug) {
    currentPath = `/${slug}`;
  } else if (path) {
    currentPath = path;
  }
  useEffect(() => {
    setSearchQuery(searchParams.get("search") || "");
  }, [searchParams]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setSearchQuery(newValue);

    const params = new URLSearchParams(searchParams.toString());
    if (newValue) {
      params.set("search", newValue);
    } else {
      params.delete("search");
    }
    params.set("page", "1");

    router.replace(`${pathname}?${params.toString()}`);
  };

  const shouldShow = (sectionViewMode) => {
    return (
      viewMode === "both" ||
      sectionViewMode === "both" ||
      viewMode === sectionViewMode
    );
  };

  if (!shouldShow(headerData?.viewMode || "both")) return null;

  const logoText =
    headerData?.values?.find((item) => item.key === "Logo text")?.value || "";
  const handleLogin = () => {
    const currentPath = window.location.pathname;
    const params = new URLSearchParams(searchParams.toString());
    params.set("chat", "open");
    const newUrl = `${currentPath}?${params.toString()}`;
    router.push(newUrl);
  };

  const onCartClick = () => {
    const currentPath = window.location.pathname;
    const params = new URLSearchParams(searchParams.toString());
    params.set("chat", "open");
    params.set("source", "cart_summary");
    const newUrl = `${currentPath}?${params.toString()}`;
    router.push(newUrl);
  };

  const handleLogout = async () => {
    localStorage.removeItem("chatSession");
    localStorage.removeItem("userAccessToken");
    localStorage.removeItem("chatWidgetOpened");
    document.cookie = "chatSession=; Max-Age=0; path=/";
    if (socket?.connected) {
      socket.disconnect();
    }

    await customerLogoutApi({
      customerId: customerAuthData?.customerId,
    });
    setCustomerAuthData(null);
  };

  return (
    <>
      <header className="bg-white dark:bg-white shadow-sm border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0 flex justify-start items-center">
                {logo && (
                  <Link
                    href={`${baseUrl}/`}
                    className="h-14 relative flex items-center justify-start"
                    aria-label="Go to homepage"
                  >
                    <div className="relative h-full w-auto">
                      <Image
                        src={logo}
                        alt="Logo"
                        width={0}
                        height={0}
                        sizes="100vw"
                        style={{
                          width: "auto",
                          height: "100%",
                          maxWidth: "100%",
                        }}
                        priority
                        unoptimized={true}
                      />
                    </div>
                  </Link>
                )}
                {logoText && (
                  <Link
                    href={`${baseUrl}/`}
                    className="ml-2 text-xl font-semibold text-gray-900 hover:text-gray-700 dark:text-gray-100 dark:hover:text-gray-300 transition-colors"
                    aria-label="Go to homepage"
                  >
                    {logoText}
                  </Link>
                )}
              </div>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-150 ease-in-out"
                  placeholder="Search products..."
                />
              </div>
            </div>

            {/* Cart + Login */}
            <div className="flex items-center gap-4">
              <LocationSelector accountTypeId={pageDetails?.accountTypeId || customerAuthData?.accountTypeId || ""} />
              <div className="relative">
                <button
                  onClick={onCartClick}
                  className="relative p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200 group"
                >
                  <ShoppingCart className="h-6 w-6" />
                  {cartItemCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-medium rounded-full h-5 w-5 flex items-center justify-center">
                      {cartItemCount > 9 ? "9+" : cartItemCount}
                    </span>
                  )}
                </button>
              </div>

              <div className="relative">
                <button
                  onClick={() => {
                    if (!customerAuthData) {
                      handleLogin();
                    } else {
                      setMenuOpen(!menuOpen);
                    }
                  }}
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:text-blue-600 transition-colors duration-200"
                >
                  {customerAuthData ? (
                    // <div className="flex flex-col items-start">
                    //   <span className="font-medium">
                    //     {customerAuthData?.name}
                    //   </span>
                    //   <span className="text-sm text-gray-500">
                    //     {customerAuthData?.countryCode}
                    //     {customerAuthData?.phoneNumber || ""}
                    //   </span>
                    // </div>
                    <div className="flex items-center justify-center h-9 w-9 rounded-full border-2 border-gray-300 text-gray-600">
                      <User className="h-5 w-5" />
                    </div>
                  ) : (
                    <>
                      <User className="h-5 w-5" />
                      <span className="hidden sm:block">Login</span>
                    </>
                  )}
                </button>

                {menuOpen && customerAuthData && (
                  <div className="absolute right-0 mt-2 w-40 rounded-lg bg-white shadow-lg border border-gray-200">
                    <button
                      onClick={() => {
                        setMenuOpen(false);
                        handleLogout();
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2 text-red-500 hover:bg-gray-100"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
