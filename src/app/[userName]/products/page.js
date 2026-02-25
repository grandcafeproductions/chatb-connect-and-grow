import { getPublishedBusinessProfileWebsitePageDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import ProductsPage from "@/components/businessProfileTemplate/pages/productsPage";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

const Page = async ({ params, searchParams }) => {
  const headersList = await headers();
  const searchParamsData = await searchParams;
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = isMobileDevice(userAgent);
  try {
    const paramsData = await params;
    const userName = paramsData.userName; // Extract userName from params

    const response = await getPublishedBusinessProfileWebsitePageDataApi({
      paramsData,
      customRoute: "/cart",
    });

    // Check if response exists and has valid data
    if (!response || !response.pageDetails) {
      console.error("Invalid response structure:", response);
      notFound(); // Return 404 page
    }

    const { pageDetails, fixedSections, logo } = response;
    const baseUrl = `/${userName}`;

    return (
      <ProductsPage
        pageDetails={pageDetails}
        fixedSections={fixedSections}
        logo={logo}
        baseUrl={baseUrl}
        viewMode={isMobile ? "mobile" : "desktop"}
        searchParams={searchParamsData}
      />
    );
  } catch (error) {
    console.error("Error loading terms and conditions page:", error);

    // You can return different UI based on error type
    if (error.status === 404) {
      notFound(); // Return 404 page for not found errors
    }

    // Return error UI for other errors
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-600 mb-4">
            Failed to load terms and conditions page.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
};

export default Page;
