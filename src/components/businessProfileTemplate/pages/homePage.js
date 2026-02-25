import Banner from "../sections/banner";
import Catalogue from "../sections/catalogsListing";
import MobHomePage from "../mob/components/home/mobHomePage";
import { ProductGrid } from "../sections/productGrid";
import Header from "../header/header";
import Footer from "../footer/footer";
import {
  getBusinessProfileWebsiteProductServicesCataloguesApi,
  getBusinessProfileWebsitePublishedCatalogueItemsApi,
  getBusinessProfileWebsitePublishedCatalogueOrGroupItemsApi,
  getBusinessProfileWebsitePublishedWebCategoryByCatalogueIdApi,
} from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";

const fetchCatalogue = async (accountTypeId) => {
  if (!accountTypeId) return;
  try {
    const response =
      await getBusinessProfileWebsiteProductServicesCataloguesApi({
        accountTypeId,
      });
    return response.data || [];
  } catch (error) {
    console.error("Error fetching catalogue:", error);
    return [];
  }
};

const getCatalogueCategory = async (accountTypeId, catalogueSlug) => {
  if (!accountTypeId || !catalogueSlug) return [];
  try {
    const response =
      await getBusinessProfileWebsitePublishedWebCategoryByCatalogueIdApi({
        accountTypeId,
        slug: catalogueSlug,
      });

    return response.data || [];
  } catch (error) {
    return [];
  }
};

const fetchProducts = async ({
  accountTypeId,
  catalogue,
  category,
  page,
  limit = 15,
  search,
}) => {
  try {
    if (!accountTypeId) {
      return {};
    }

    const params = {
      accountTypeId,
      slug: catalogue,
      search: search,
      category,
      page: page,
      limit: limit,
    };

    const response = await getBusinessProfileWebsitePublishedCatalogueItemsApi(
      params
    );

    // setProducts(response.data || []);
    // setTotalPages(response.size || 1);
    return response;
  } catch (error) {
    console.error("Error fetching products:", error);
    return {};
  }
};

const getFeaturedProducts = async (pageDetails) => {
  const productsConnectionSection = pageDetails?.sections?.find(
    (sec) => sec.name == "Products Connection"
  );
  const catalogueData = productsConnectionSection?.values?.find(
    (item) => item?.key === "catalogueId"
  );
  const catalogueId = catalogueData?.value || "";
  if (!pageDetails?.accountTypeId) return;
  if (!catalogueId) return [];
  try {
    const params = {
      accountTypeId: pageDetails?.accountTypeId,
      catalogId: catalogueId,
      status: "Published",
      page: 1,
      limit: 10,
      mode: catalogueData?.label,
    };

    // const response = await getPublishedWebProductsByCatalogueId(params);
    const response =
      await getBusinessProfileWebsitePublishedCatalogueOrGroupItemsApi(params);
    return response.data || [];
  } catch (error) {
    console.error("Error fetching catalogue:", error);
    return [];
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
          section.viewMode === "both" || section.viewMode === viewMode
      )
      ?.sort((a, b) => a.indexPosition - b.indexPosition) || [];

  const banners = sections.filter((s) => s.name === "Banner");
  const catalogue = (await fetchCatalogue(accountTypeId)) || [];

  const categories =
    (await getCatalogueCategory(
      accountTypeId,
      searchParamsData?.catalogue || ""
    )) || [];

  let products = [];
  let totalPages = 1;
  if (viewMode == "mobile") {
    products = (await getFeaturedProducts(pageDetails)) || [];
  } else {
    const productsResponse = await fetchProducts({
      accountTypeId,
      catalogue: searchParamsData?.catalogue,
      status: searchParamsData?.status,
      category: searchParamsData?.category,
      page: searchParamsData?.page,
      // limit: searchParamsData?.limit,
      search: searchParamsData?.search,
    });

    if (productsResponse) {
      products = productsResponse.data || [];
      totalPages = productsResponse.size || 1;
    }
  }

  return viewMode == "mobile" ? (
    <MobHomePage
      pageDetails={pageDetails}
      fixedSections={fixedSections}
      isEditMode={isEditMode}
      viewMode={viewMode}
      baseUrl={baseUrl}
      logo={logo}
      catalogue={catalogue}
      products={products}
    />
  ) : (
    <div className="relative  bg-white">
      {fixedSections?.section?.headerSection && (
        <Header
          pageDetails={pageDetails}
          fixedSections={fixedSections}
          viewMode={viewMode}
          baseUrl={baseUrl}
          logo={logo}
        />
      )}
      <main className="max-w-7xl mx-auto px-4 space-y-3 sm:px-6 lg:px-8 py-8">
        {banners.length > 0 && (
          <div className="relative w-full h-fit overflow-hidden">
            <Banner banners={banners} />
          </div>
        )}
        <Catalogue
          searchParamsData={searchParamsData}
          catalogue={catalogue}
          categories={categories}
          accountTypeId={accountTypeId}
        />
        <ProductGrid
          baseUrl={baseUrl}
          products={products}
          totalPages={totalPages}
        />
      </main>
      {fixedSections?.section?.footerSection && (
        <Footer
          fixedSections={fixedSections}
          logo={logo}
          baseUrl={baseUrl}
          isEditMode={isEditMode}
        />
      )}
    </div>
  );
};

export default HomePage;
