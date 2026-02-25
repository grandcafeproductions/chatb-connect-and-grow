import { redirect } from "next/navigation";
import MobProducts from "../mob/components/products/mobProducts";
import {
  getBusinessProfileWebsiteProductServicesCataloguesApi,
  getBusinessProfileWebsitePublishedCatalogueItemsApi,
  getBusinessProfileWebsitePublishedWebCategoryByCatalogueIdApi,
} from "@/api/businessProfileWebsite/businessProfileWebsitePublicApi";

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

const ProductsPage = async ({
  pageDetails,
  viewMode,
  baseUrl = "",
  logo = "",
  fixedSections,
  searchParams = {},
}) => {
  if (viewMode !== "mobile") {
    redirect(`${baseUrl}/`);
  }

  // Fetch data server-side
  const accountTypeId = pageDetails?.accountTypeId;

  // Determine selected catalogue from URL
  let catalogueSlug = searchParams.catalogue || "";

  const catalogueResponse =
    await getBusinessProfileWebsiteProductServicesCataloguesApi({
      accountTypeId: accountTypeId,
      limit: 1,
    });
  const catalogue = catalogueResponse?.data || [];
  const catalogueName = catalogue?.[0]?.name  ||"";
  if (!catalogueSlug) {
    if (!catalogue?.[0]?.slug) {
      redirect(`${baseUrl}/`);
    }
    catalogueSlug = catalogue[0]?.slug || "";
  }

  const catalogueCategories =
    (await getCatalogueCategory(accountTypeId, catalogueSlug || "")) || [];

  // Prepare product filters from URL
  const filters = {
    page: parseInt(searchParams.page) || 1,
    limit: 10,
    sortBy: searchParams.sort || "name",
    priceRange: searchParams.price
      ? searchParams.price.split("-").map(Number)
      : [0, 200000],
    inStockOnly: searchParams.inStock === "true",
    freeShipping: searchParams.freeShipping === "true",
    onSale: searchParams.onSale === "true",
    minRating: parseInt(searchParams.rating) || 0,
  };

  // Fetch products with filters
  let products = [];
  let totalPages = 1;
  let maxPrice = 200000;
  const category = searchParams.category || "";

  if (accountTypeId) {
    try {
      const params = {
        accountTypeId,
        slug: catalogueSlug,
        category: category,
        // catalogId: selectedCatalogue?._id || "",
        status: "Published",
        page: filters.page,
        limit: filters.limit,
      };

      // Add filters if not default
      if (filters.sortBy && filters.sortBy !== "name") {
        params.sortBy = filters.sortBy;
      }

      if (filters.priceRange && filters.priceRange.length === 2) {
        params.priceRange = [
          String(filters.priceRange[0]),
          String(filters.priceRange[1]),
        ];
      }

      if (filters.inStockOnly) {
        params.inStockOnly = true;
      }

      if (filters.freeShipping) {
        params.freeShipping = true;
      }

      if (filters.onSale) {
        params.onSale = true;
      }

      if (filters.minRating && filters.minRating > 0) {
        params.minRating = filters.minRating;
      }

      const response =
        await getBusinessProfileWebsitePublishedCatalogueItemsApi(params);
      products = response?.data || [];
      totalPages = response?.size || 1;
      maxPrice = response.maxSalePrice || 200000;
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }

  return viewMode === "mobile" ? (
    <MobProducts
      pageDetails={pageDetails}
      fixedSections={fixedSections}
      viewMode={viewMode}
      baseUrl={baseUrl}
      logo={logo}
      // Pass server-fetched data
      selectedCategoryId={category}
      catalogueCategories={catalogueCategories}
      products={products}
      totalPages={totalPages}
      currentPage={filters.page}
      maxPrice={maxPrice}
      // Pass current filter values
      sortBy={filters.sortBy}
      priceRange={filters.priceRange}
      filters={{
        inStockOnly: filters.inStockOnly,
        freeShipping: filters.freeShipping,
        onSale: filters.onSale,
        minRating: filters.minRating,
      }}
      catalogueName={catalogueName}
    />
  ) : (
    <div className="bg-white flex justify-center items-center min-h-screen">
      <p>This Page Only Available For Mobile View</p>
    </div>
  );
};

export default ProductsPage;
