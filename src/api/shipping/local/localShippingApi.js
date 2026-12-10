import userAxios from "@/lib/axios/axios";

/* ================================
   Zone APIs
================================= */

// ✅ Get Zones
export const getZoneLocalShippingApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/local/zone/get`,
    { params }
  );
  return response.data;
};

// ✅ Add Zone
export const addZoneLocalShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/local/zone/add`,
    data
  );
  return response.data;
};

// ✅ Edit Zone
export const editZoneLocalShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/local/zone/edit`,
    data
  );
  return response.data;
};

// ✅ Delete Zone
export const deleteZoneLocalShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/local/zone/delete`,
    data
  );
  return response.data;
};
