import { getPublishedBusinessProfileWebsitePageDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import CatalogueItemDetailsChatWidget from "@/components/catalogueItemsDetails/chatWidget/catalogueItemDetailsChatWidget";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";

const Page = async ({ params }) => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = isMobileDevice(userAgent);
  const paramsData = await params;
  const userName = paramsData.userName;

  // If not mobile, redirect to home page
  if (!isMobile) {
    redirect(`/${userName}?chat=open`); // Redirect to user's home page
  }

  try {
    const paramsData = await params;
    const response = await getPublishedBusinessProfileWebsitePageDataApi({
      paramsData,
      customRoute: "/",
    });

    // Check if response exists and has valid data
    if (!response || !response.pageDetails) {
      console.error("Invalid response structure:", response);
      notFound(); // Return 404 page
    }

    const { pageDetails } = response;
    const baseUrl = `/${userName}`;

    return (
      <CatalogueItemDetailsChatWidget
        pageDetails={pageDetails}
        userId={pageDetails.userId}
        accountTypeId={pageDetails.accountTypeId}
        viewMode="mobile" // Changed to mobile since we know it's mobile
        allowedAllActions={true}
        defaultWidgetOpen={true}
        baseUrl={baseUrl}
      />
    );
  } catch (error) {
    console.error("Error loading privacy policy page:", error);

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
            Failed to load privacy policy page.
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
