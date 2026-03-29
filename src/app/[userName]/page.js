import { getPublishedBusinessProfileWebsitePageDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import HomePageLayout from "@/components/businessProfileTemplate/pages/homePageLayout";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

const Page = async ({ params, searchParams }) => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = isMobileDevice(userAgent);
  const searchParamsData = await searchParams;

  try {
    const paramsData = await params;
    const userName = paramsData.userName;

    const response = await getPublishedBusinessProfileWebsitePageDataApi({
      paramsData,
      customRoute: "/",
    });

    if (!response || !response.pageDetails) {
      console.error("Invalid response structure:", response);
      notFound();
    }

    const { pageDetails, fixedSections, logo } = response;
    const baseUrl = `/${userName}`;

    return (
      <HomePageLayout
        pageDetails={pageDetails}
        fixedSections={fixedSections}
        logo={logo}
        baseUrl={baseUrl}
        viewMode={isMobile ? "mobile" : "desktop"}
        searchParamsData={searchParamsData}
      />
    );
  } catch (error) {
    console.error("Error loading home page:", error);

    if (error.status === 404) {
      notFound();
    }

    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            Something went wrong
          </h1>
          <p className="text-gray-600 mb-4">Failed to load home page.</p>
        </div>
      </div>
    );
  }
};

export default Page;
