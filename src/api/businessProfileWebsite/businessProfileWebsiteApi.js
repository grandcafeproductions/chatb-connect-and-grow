import userAxios from "@/lib/axios/axios";

// 1. Get current user's business info
export const fetchMyBusinessApi = async () => {
  try {
    const response = await userAxios.get("/business_profile_website/user_name");
    return response.data;
  } catch (error) {
    if (error.response?.status === 404) {
      return { success: false, requireSetup: true };
    }
    throw error;
  }
};

// 2. Check if username is available
export const checkUsernameAvailabilityApi = async (username) => {
  try {
    const response = await userAxios.post("/business_profile_website/check_username", { username });
    return response.data;
  } catch (error) {
    return {
      success: false,
      available: false,
      message: error.response?.data?.message || "Failed to check availability",
    };
  }
};

// 3. Set the username permanently
export const setBusinessUsernameApi = async (username) => {
  try {
    const response = await userAxios.post("/business_profile_website/set_username", { username });
    return response.data;
  } catch (error) {
    throw error; // Let caller (modal) handle and display error
  }
};

export const getBusinessProfileWebsitePagesApi = async (params) => {
    const response = await userAxios.get(`/business_profile_website/template/get_website_pages`, { params }); 
    return response.data; // pages count
}

export const updateBusinessProfileWebsiteTemplateSettingsFixedSectionsApi = async (data) => {
  const response = await userAxios.post(
    `/business_profile_website/template/update_website_template_settings_fixed_sections`,
    data
  );
  return response.data;
}

export const updateBusinessProfileWebsitePageSectionDataApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/update_page_section_data`, data);
    return response.data; // 
}

export const duplicateBusinessProfileWebsitePageSectionApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/duplicate_website_page_section`, data);
    return response.data;
}

export const updateBusinessProfileWebsitePageSettingsApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/update_website_page_settings`, data); 
    return response.data;
}

export const updateBusinessProfileWebsitePageAndSectionsApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/update_website_page_and_sections`, data);
    return response.data;
}

export const updateBusinessProfileWebsiteStatusApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/update_website_status`, data);
    return response.data;
}

export const getBusinessProfileWebsiteSettingsApi = async (params) => {
    const response = await userAxios.get(`/business_profile_website/template/get_website_settings`, { params }); 
    return response.data;
}

export const updateBusinessProfileWebsiteSettingsApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/update_website_settings`, data);
    return response.data;
}

export const resetBusinessProfileTemplateApi = async (data) => {
    const response = await userAxios.post(`/business_profile_website/template/reset_website_template` , data); 
    return response.data;
}