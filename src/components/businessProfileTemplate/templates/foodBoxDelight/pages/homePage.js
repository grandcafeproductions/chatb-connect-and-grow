import {
  getBusinessProfileWebsiteProductServicesCataloguesApi,
  getBusinessProfileWebsitePublishedCatalogueItemsApi,
} from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";
import HomePageClient from "./homePageClient";

const fetchCatalogue = async (accountTypeId) => {
  if (!accountTypeId) return [];

  try {
    const response = await getBusinessProfileWebsiteProductServicesCataloguesApi({
      accountTypeId,
    });
    return response?.data || [];
  } catch (error) {
    console.error("Error fetching FoodBox catalogue:", error);
    return [];
  }
};

const fetchFeaturedProducts = async (accountTypeId, popularItemsSection) => {
  if (!accountTypeId) return [];

  try {
    const catalogueSlug = popularItemsSection?.values?.find(
      (item) => item.key === "group-catalogue-slug",
    )?.value;

    if (!catalogueSlug) return [];

    const response = await getBusinessProfileWebsitePublishedCatalogueItemsApi({
      accountTypeId,
      slug: catalogueSlug,
      page: 1,
      limit: 4,
    });

    return response?.data || [];
  } catch (error) {
    console.error("Error fetching FoodBox featured products:", error);
    return [];
  }
};

const fetchProducts = async ({
  accountTypeId,
  activeCategory = "all",
  searchQuery = "",
  page = 1,
}) => {
  if (!accountTypeId) {
    return { data: [], size: 1, totalRecords: 0 };
  }

  try {
    const response = await getBusinessProfileWebsitePublishedCatalogueItemsApi({
      accountTypeId,
      catalogId: activeCategory === "all" ? null : activeCategory,
      search: searchQuery,
      page,
      limit: 12,
    });

    return response || { data: [], size: 1, totalRecords: 0 };
  } catch (error) {
    console.error("Error fetching FoodBox products:", error);
    return { data: [], size: 1, totalRecords: 0 };
  }
};

const HomePage = async ({
  pageDetails,
  viewMode,
  isEditMode = false,
  baseUrl = "",
  logo = "",
  fixedSections,
  searchParamsData = {},
}) => {
  const accountTypeId = pageDetails?.accountTypeId;
  const sections =
    pageDetails?.sections
      ?.filter(
        (section) =>
          (section.viewMode === "both" || section.viewMode === viewMode) &&
          section.status !== "hide",
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];

  const popularItemsSection = sections.find(
    (section) => section.name === "Popular Items",
  );

  const initialSearchQuery = searchParamsData?.search || "";
  const initialActiveCategory = searchParamsData?.catalogId || "all";
  const initialPage = Number(searchParamsData?.page || 1);

  const [initialCatalogue, initialFeaturedProducts, initialProductsResponse] =
    await Promise.all([
      fetchCatalogue(accountTypeId),
      fetchFeaturedProducts(accountTypeId, popularItemsSection),
      fetchProducts({
        accountTypeId,
        activeCategory: initialActiveCategory,
        searchQuery: initialSearchQuery,
        page: initialPage,
      }),
    ]);

  return (
    <HomePageClient
      pageDetails={pageDetails}
      viewMode={viewMode}
      isEditMode={isEditMode}
      baseUrl={baseUrl}
      logo={logo}
      fixedSections={fixedSections}
      initialCatalogue={initialCatalogue}
      initialFeaturedProducts={initialFeaturedProducts}
      initialProducts={initialProductsResponse?.data || []}
      initialTotalProductCount={initialProductsResponse?.totalRecords || 0}
      initialHasMoreProducts={
        initialPage < (initialProductsResponse?.size || 1)
      }
      initialSearchQuery={initialSearchQuery}
      initialActiveCategory={initialActiveCategory}
    />
  );
};

export default HomePage;
