import { getPublishedBusinessProfileWebsiteSEODataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import { CartProvider } from "@/components/businessProfileTemplate/context/v1CartContext";
import CatalogueItemDetailsChatWidget from "@/components/catalogueItemsDetails/chatWidget/catalogueItemDetailsChatWidget";
import CurrentBusinessWatcher from "@/components/currentBusinessWatcher/currentBusinessWatcher";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import Script from "next/script";

export async function generateMetadata({ params }) {
  const paramsData = await params;
  const response = await getPublishedBusinessProfileWebsiteSEODataApi({
    paramsData,
    customRoute: "/",
  });

  const { seo } = response || {};
  const metadata = {
    title: seo?.title || "",
    description: seo?.description || "",
    keywords: seo?.keywords || "",
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: `https://app.colaber.in/${paramsData?.userName || ""}`,
      images: seo?.ogImage ? [{ url: seo?.ogImage }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: seo?.title,
      description: seo?.description,
      images: seo?.ogImage ? [{ url: seo?.ogImage }] : [],
    },
  };
  return metadata;
}

const Layout = async ({ children, params }) => {
  // Get params data
  const paramsData = await params;
  const userName = paramsData.userName;

  // Get headers for user agent detection
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = isMobileDevice(userAgent);

  try {
    // Fetch page data
    const response = await getPublishedBusinessProfileWebsiteSEODataApi({
      // getPublishedBusinessProfileWebsitePageDataApi
      paramsData,
      customRoute: "/",
    });

    const { pageDetails } = response || {};
    const baseUrl = `/${userName}`;

    return (
      <div className="bg-white text-black">
        {/* Script runs on client side only */}
        <Script id="theme-script" strategy="afterInteractive">
          {`
            // Remove dark mode class on initial load
            if (typeof document !== 'undefined') {
              document.documentElement.classList.remove('dark');
            }
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('dark-mode', 'false');
            }
          `}
        </Script>

        <CartProvider pageDetails={pageDetails}>
          <CurrentBusinessWatcher
            userName={userName}
            pageDetails={pageDetails}
          />
          {children}
          {/* Only render chat widget if we have the required data */}
          {!isMobile && pageDetails?.userId && pageDetails?.accountTypeId && (
            <CatalogueItemDetailsChatWidget
              pageDetails={pageDetails}
              userId={pageDetails.userId}
              accountTypeId={pageDetails.accountTypeId}
              viewMode="desktop"
              allowedAllActions={true}
              defaultWidgetOpen={false}
              baseUrl={baseUrl}
            />
          )}
        </CartProvider>
      </div>
    );
  } catch (error) {
    console.error("Error in Layout:", error);

    // Return children without chat widget on error
    return (
      <>
        <Script id="theme-script" strategy="afterInteractive">
          {`
            // Remove dark mode class on initial load
            if (typeof document !== 'undefined') {
              document.documentElement.classList.remove('dark');
            }
            if (typeof localStorage !== 'undefined') {
              localStorage.setItem('dark-mode', 'false');
            }
          `}
        </Script>
        <CartProvider>{children}</CartProvider>
      </>
    );
  }
};

export default Layout;
