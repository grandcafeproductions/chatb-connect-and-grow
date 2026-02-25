// app/product/[userName]/[slug]/page.js
import { getPublishedBusinessProfileWebsitePageDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import { getCatalogueProductDetailsApi } from "@/api/businessWebsite/websiteTemplate/eCommerceTemplatePgeApi";
import ErrorComponent from "@/components/businessProfileTemplate/errorComponent/errorComponent";
import Footer from "@/components/businessProfileTemplate/footer/footer";
import Header from "@/components/businessProfileTemplate/header/header";
import CatalogueProductDetailsClient from "@/components/catalogueItemsDetails/product/catalogueProductDetails";
import MobCatalogueProductDetailsClient from "@/components/catalogueItemsDetails/product/mobCatalogueProductDetails";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug, userName } = await params;

  try {
    const response = await getCatalogueProductDetailsApi({ productSlug: slug });
    const product = response?.data;

    return {
      title: `${product?.name || "Product Details"} | ${userName}`,
      description:
        product?.description?.substring(0, 160) ||
        `View ${product?.name || "product"} details`,
      openGraph: {
        title: product?.name,
        description: product?.description?.substring(0, 160),
        images: product?.images?.[0] ? [product.images[0]] : [],
      },
    };
  } catch (error) {
    return {
      title: `Product Details - ${userName}`,
      description: `View product details`,
    };
  }
}

async function getProductData(slug) {
  try {
    const response = await getCatalogueProductDetailsApi({
      productSlug: slug,
      needRelatedItems: true,
    });
    return response?.data || null;
  } catch (error) {
    console.error("Error fetching product data:", error);
    return null;
  }
}

const Page = async ({ params }) => {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";
  const isMobile = isMobileDevice(userAgent);
  try {
    const paramsData = await params;
    const userName = paramsData.userName; // Extract userName from params
    const { slug } = paramsData;
    const response = await getPublishedBusinessProfileWebsitePageDataApi({
      paramsData,
      customRoute: "/",
    });

    // Check if response exists and has valid data
    if (!response) {
      console.error("Invalid response structure:", response);
      notFound(); // Return 404 page
    }

    const { fixedSections, logo, pageDetails } = response;
    const baseUrl = `/${userName}`;

    const product = await getProductData(slug);
    if (!product) {
      return <ErrorComponent error={{ status: 404 }} baseUrl={baseUrl} />;
    }
    if (product?.accountTypeId !== pageDetails?.accountTypeId) {
      return <ErrorComponent error={{ status: 404 }} baseUrl={baseUrl} />;
    }
    return isMobile ? (
      <MobCatalogueProductDetailsClient
        pageDetails={pageDetails}
        fixedSections={fixedSections}
        baseUrl={baseUrl}
        logo={logo}
        initialProduct={product}
      />
    ) : (
      <>
        {fixedSections?.section?.headerSection && (
          <Header
            pageDetails={pageDetails}
            fixedSections={fixedSections}
            viewMode={isMobile ? "mobile" : "desktop"}
            baseUrl={baseUrl}
            logo={logo}
          />
        )}
        <CatalogueProductDetailsClient
          baseUrl={baseUrl}
          initialProduct={product}
        />

        {fixedSections?.section?.footerSection && (
          <Footer fixedSections={fixedSections} logo={logo} baseUrl={baseUrl} />
        )}
      </>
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
