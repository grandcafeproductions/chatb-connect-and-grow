// MobAccount
import {
  User,
  Phone,
  MapPin,
  Package,
  LogOut,
  ChevronRight,
  Undo2,
  BookOpen,
  Shield,
  Truck,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import MobFooter from "../mobFooter";
import { useCart } from "@/components/businessProfileTemplate/context/v1CartContext";

const MobAccount = ({
  pageDetails,
  viewMode,
  updateWebsitePage,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
}) => {
  const { customerAuthData, setCustomerAuthData } = useCart();
  const colorPalette = pageDetails?.colorPalette || {};
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const clearSession = () => {
    localStorage.removeItem("chatSession");
    localStorage.removeItem("userAccessToken");
    localStorage.removeItem("chatWidgetOpened");
    document.cookie = "chatSession=; Max-Age=0; path=/";
    setCustomerAuthData(null);
  };

  const menuItems = [
    {
      icon: Package,
      label: "My Orders",
      color: "text-blue-600",
      page: "/chat?source=orders",
    },
    {
      icon: MapPin,
      label: "Delivery Address",
      color: "text-green-600",
      page: "/delivery-address",
    },
    {
      icon: Truck,
      label: "Shipping Policy",
      color: "text-orange-600",
      page: "/shipping-policy",
    },
    {
      icon: Undo2,
      label: "Refund / Return",
      color: "text-red-600",
      page: "/refund-return",
    },
    {
      icon: BookOpen,
      label: "Terms & Conditions",
      color: "text-gray-600",
      page: "/terms-and-conditions",
    },
    {
      icon: Shield,
      label: "Privacy Policy",
      color: "text-indigo-600",
      page: "/privacy-policy",
    },
  ];

  const onTabChange = (tabId) => {
    router.push(`${baseUrl}${tabId}`);
  };

  // Loading State
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {/* Loading Header Skeleton */}
        <div className="bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse px-4 py-8">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
            <div className="flex-1">
              <div className="h-6 w-32 bg-gray-300 rounded mb-2"></div>
              <div className="h-4 w-24 bg-gray-300 rounded"></div>
            </div>
          </div>
        </div>

        {/* Menu Items Skeleton */}
        <div className="px-4 mb-6 mt-6">
          <div className="h-5 w-40 bg-gray-300 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div
                key={item}
                className="w-full flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100"
              >
                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 bg-gray-300 rounded"></div>
                  <div className="h-5 w-32 bg-gray-300 rounded"></div>
                </div>
                <div className="h-5 w-5 bg-gray-300 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button Skeleton */}
        <div className="px-4 mb-6">
          <div className="w-full h-12 bg-gray-200 rounded-xl"></div>
        </div>

        {/* Footer Skeleton */}
        {fixedSections?.section?.mobFooterSection && (
          <div className="mt-auto">
            <div className="h-16 bg-gray-200 animate-pulse"></div>
          </div>
        )}
      </div>
    );
  }

  // Not Logged In State
  if (!customerAuthData?.customerId) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
          {/* Illustration Container */}
          <div className="relative mb-8">
            <div className="w-28 h-28 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center mb-2">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-200 to-purple-200 rounded-full flex items-center justify-center">
                <svg
                  className="w-10 h-10 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
            </div>
            {/* Decorative dots */}
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full"></div>
            <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-green-400 rounded-full"></div>
          </div>

          {/* Message */}
          <div className="text-center max-w-md mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Welcome Back!
            </h2>
            <p className="text-gray-600 text-base leading-relaxed">
              Sign in to access your account details, track orders, manage
              addresses, and get personalized recommendations.
            </p>
          </div>

          {/* Login Button */}
          <button
            onClick={() => router.push(`${baseUrl}/chat`)}
            className="group relative w-full max-w-md bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center space-x-3 mb-8"
          >
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity"></span>
            <svg
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
              />
            </svg>
            <span className="text-lg">Login to Your Account</span>
          </button>
        </div>

        {fixedSections?.section?.mobFooterSection && (
          <MobFooter
            fixedSections={fixedSections}
            isEditMode={isEditMode}
            viewMode={viewMode}
            colorPalette={colorPalette}
            updateWebsitePage={updateWebsitePage}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}
      </div>
    );
  }

  // Logged In State
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Profile Header with enhanced design */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 px-6 py-10 text-white">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-32 translate-x-32"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full translate-y-48 -translate-x-48"></div>
        </div>

        <div className="relative flex items-center space-x-5">
          <div className="relative">
            <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center ring-4 ring-white/30">
              <User className="h-10 w-10" />
            </div>
            {/* Online indicator */}
            <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-400 rounded-full ring-2 ring-white"></div>
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-1">
              {customerAuthData?.name}
            </h2>
            <p className="text-blue-100 flex items-center space-x-2 text-sm">
              <Phone className="h-4 w-4" />
              <span>
                {customerAuthData?.countryCode || ""}
                {customerAuthData?.phoneNumber || ""}
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items with improved layout */}
      <div className="px-5 my-4">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          {/* Header */}
          <div className="px-5 pt-5 pb-3 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center">
              <span className="w-1 h-5 bg-blue-600 rounded-full mr-3"></span>
              Account Management
            </h3>
            <p className="text-sm text-gray-500 mt-1">
              Manage your orders, addresses, and preferences
            </p>
          </div>

          {/* Menu Items Grid */}
          <div className="divide-y divide-gray-100">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => onTabChange(item.page)}
                className="w-full flex items-center justify-between p-5 hover:bg-gray-50 active:bg-gray-100 transition-all duration-200 group"
              >
                <div className="flex items-center space-x-4">
                  <div
                    className={`p-2.5 rounded-xl ${item.color.replace(
                      "text",
                      "bg"
                    )} bg-opacity-10 group-hover:scale-110 transition-transform`}
                  >
                    <item.icon className={`h-5 w-5 ${item.color}`} />
                  </div>
                  <div className="text-left">
                    <span className="font-medium text-gray-900 block">
                      {item.label}
                    </span>
                    <span className="text-xs text-gray-500 mt-0.5">
                      View and manage
                    </span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {item.badge && (
                    <span className="bg-blue-100 text-blue-800 text-xs px-2.5 py-1 rounded-full">
                      {item.badge}
                    </span>
                  )}
                  <ChevronRight className="h-5 w-5 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all" />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Logout Button with improved design */}
      <div className="px-5 mb-8 mt-auto">
        <button
          onClick={clearSession}
          className="group w-full flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-red-50 to-orange-50 text-red-600 rounded-2xl border border-red-100 hover:border-red-200 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
        >
          <div className="p-2 bg-red-100 rounded-lg group-hover:scale-110 transition-transform">
            <LogOut className="h-5 w-5" />
          </div>
          <span className="font-semibold">Sign Out</span>
          <span className="text-sm text-red-400">
            ({customerAuthData?.name?.split(" ")[0]})
          </span>
        </button>
      </div>

      {fixedSections?.section?.mobFooterSection && (
        <MobFooter
          fixedSections={fixedSections}
          isEditMode={isEditMode}
          viewMode={viewMode}
          colorPalette={colorPalette}
          updateWebsitePage={updateWebsitePage}
          baseUrl={baseUrl}
          logo={logo}
        />
      )}
    </div>
  );
};

export default MobAccount;
