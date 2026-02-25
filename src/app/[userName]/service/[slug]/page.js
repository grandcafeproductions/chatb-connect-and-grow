import { getPublishedBusinessProfileWebsitePageDataApi } from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import { getCatalogueServiceDetailsBySlugApi } from "@/api/businessWebsite/websiteTemplate/eCommerceTemplatePgeApi";
import ErrorComponent from "@/components/businessProfileTemplate/errorComponent/errorComponent";
import Footer from "@/components/businessProfileTemplate/footer/footer";
import Header from "@/components/businessProfileTemplate/header/header";
import CatalogueServiceDetailsClient from "@/components/catalogueItemsDetails/service/catalogueServiceDetails";
import CatalogueServiceDetailsMobile from "@/components/catalogueItemsDetails/service/catalogueServiceDetailsMobile";
import { isMobileDevice } from "@/utils/userAgent/userAgent";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  try {
    const response = await getCatalogueServiceDetailsBySlugApi({
      serviceSlug: slug,
    });
    const service = response?.data;

    return {
      title: `${service?.name || "Service Details"}`,
      description:
        service?.description?.substring(0, 160) ||
        `View ${service?.name || "service"} details`,
      openGraph: {
        title: service?.name,
        description: service?.description?.substring(0, 160),
        images: service?.images?.[0] ? [service.images[0]] : [],
      },
    };
  } catch (error) {
    return {
      title: `Service Details`,
      description: `View service details`,
    };
  }
}

async function getServiceData(slug) {
  try {
    const response = await getCatalogueServiceDetailsBySlugApi({
      serviceSlug: slug,
    });

    if (response?.success && response?.data) {
      const item = response.data;
      const durationMatch = item.packages?.[0]?.duration?.match(/(\d+)/);
      const duration_days = durationMatch ? parseInt(durationMatch[1]) : 7;

      const packageData = {
        ...item,
        id: item._id || Math.random().toString(),
        title: item.name || "Package",
        description: item.description || "Experience an unforgettable journey",
        full_description:
          item.description || "Experience an unforgettable journey",
        location: item.location,
        duration_days: duration_days,
        price: item.packages?.[0]?.price || item.price || 0,
        category: item.categoryId,
        image_url:
          item.images?.[0] ||
          "https://via.placeholder.com/800x600?text=Package",
        images: item.images || [],
        featured: item.featured || false,
        created_at: item.createdAt || new Date().toISOString(),
        slug: item.slug,
        userId: item.userId,
        accountTypeId: item.accountTypeId,
        originalPackages: item.packages || [],
      };

      // Create variants from API packages array
      let variants = [];

      if (
        item.packages &&
        Array.isArray(item.packages) &&
        item.packages.length > 0
      ) {
        variants = item.packages.map((pkg, index) => {
          const pkgDurationMatch = pkg.duration?.match(/(\d+)/);
          const pkgDurationDays = pkgDurationMatch
            ? parseInt(pkgDurationMatch[1])
            : duration_days;

          return {
            ...pkg,
            id: pkg._id || `variant-${index + 1}`,
            package_id: item._id || packageData?.id,
            name: pkg.name || `Package Variant ${index + 1}`,
            description:
              pkg.description ||
              `Experience an unforgettable ${pkgDurationDays}-day journey`,
            price: pkg.price || 0,
            duration_days: pkg.duration,
            inclusions: pkg.inclusions,
            created_at: pkg.createdAt || new Date().toISOString(),
            slug: pkg.slug || packageData?.slug,
            max_adults: 10,
            max_children: 5,
            originalPackage: pkg,
          };
        });
      }

      let processedRelatedServices = [];
      if (
        response?.relatedServices &&
        Array.isArray(response?.relatedServices)
      ) {
        processedRelatedServices = response.relatedServices.map((service) => ({
          ...service,
          _id: service._id || Math.random().toString(),
          name: service.name || "Related Service",
          slug: service.slug || service._id,
          images: service.images || [],
          location: service.location,
          featured: service.featured,
          categoryId: service.categoryId,
          // Extract price - try different possible fields
          price:
            service.price ||
            service.packages?.[0]?.price ||
            service.originalPackages?.[0]?.price ||
            "0",
          description: service.description,
          // Store the original package data for reference
          originalPackages: service.packages || service.originalPackages || [],
        }));
      }

      return {
        packageData,
        variants,
        relatedServices: processedRelatedServices || [],
      };
    }

    return {
      packageData: null,
      variants: [],
      relatedServices: [],
    };
  } catch (error) {
    console.error("Error fetching service data:", error);
    return {
      packageData: null,
      variants: [],
    };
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
    if (!response || !response.pageDetails) {
      console.error("Invalid response structure:", response);
      notFound(); // Return 404 page
    }

    const { fixedSections, logo, pageDetails } = response;
    const baseUrl = `/${userName}`;
    const serviceData = await getServiceData(slug);

    if (!serviceData) {
      return <ErrorComponent error={{ status: 404 }} baseUrl={baseUrl} />;
    }

    if (
      serviceData?.packageData?.accountTypeId !== pageDetails?.accountTypeId
    ) {
      return <ErrorComponent error={{ status: 404 }} baseUrl={baseUrl} />;
    }

    return (
      <>
        {fixedSections?.section?.headerSection && !isMobile && (
          <Header
            fixedSections={fixedSections}
            viewMode={isMobile ? "mobile" : "desktop"}
            baseUrl={baseUrl}
            logo={logo}
            pageDetails={pageDetails}
          />
        )}
        {isMobile ? (
          <CatalogueServiceDetailsMobile
            slug={slug}
            initialPackageData={serviceData.packageData}
            initialVariants={serviceData.variants}
            relatedServices={serviceData.relatedServices}
            baseUrl={baseUrl}
          />
        ) : (
          <CatalogueServiceDetailsClient
            slug={slug}
            initialPackageData={serviceData.packageData}
            initialVariants={serviceData.variants}
            relatedServices={serviceData.relatedServices}
            baseUrl={baseUrl}
          />
        )}

        {fixedSections?.section?.footerSection && !isMobile && (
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
