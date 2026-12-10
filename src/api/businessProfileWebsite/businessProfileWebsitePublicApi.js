import userAxios from "@/lib/axios/axios";

// Get catalogue  by account type id,
export const getBusinessProfileWebsiteProductServicesCataloguesApi = async (params) => {
  const response = await userAxios.get(
    "/business_profile_website/public/get_product_services_catalogues",
    { params }
  );
  return response.data;
};

export const getBusinessProfileWebsitePublishedWebCategoryByCatalogueIdApi = async (params) => {
  const response = await userAxios.get(
    "/business_profile_website/public/get_catalogue_categories_by_account_type_id",
    { params }
  );
  return response.data;
};

export const getBusinessProfileWebsitePublishedCatalogueItemsApi = async (params) => {
  try {
    const response = await userAxios.get(
      "/business_profile_website/public/get_catalogue_items_for_public",
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getBusinessProfileWebsitePublishedCatalogueOrGroupItemsApi = async (params) => {
  try {
    const response = await userAxios.get(
      "/business_profile_website/public/get_catalogue_or_group_items_for_public",
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getPublishedBusinessProfileWebsitePageDataApi = async (params) => {
  try {
    const response = await userAxios.get(
      "/business_profile_website/public/get_page_data",
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

export const getPublishedBusinessProfileWebsiteSEODataApi = async (params) => {
  try {
    const response = await userAxios.get(
      "/business_profile_website/public/get_seo_data",
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

export const getBusinessProfileWebsiteContactDataApi = async (params) => {
  try {
    const response = await userAxios.get(
      "/business_profile_website/public/get_contact_data",
      { params }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}