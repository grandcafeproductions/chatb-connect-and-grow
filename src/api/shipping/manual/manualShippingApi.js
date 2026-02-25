import userAxios from "@/lib/axios/axios";

/* ================================
   Dispatch Point APIs
================================= */

// ✅ Get Dispatch Points
export const getDispatchManualShippingApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/manual/dispatch/get`,
    { params }
  );
  return response.data;
};

// ✅ Add Dispatch Point
export const addDispatchManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/dispatch/add`,
    data
  );
  return response.data;
};

// ✅ Edit Dispatch Point
export const editDispatchManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/dispatch/edit`,
    data
  );
  return response.data;
};

// ✅ Delete Dispatch Point
export const deleteDispatchManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/dispatch/delete`,
    data
  );
  return response.data;
};

/* ================================
   Zone APIs
================================= */

// ✅ Get Zones
export const getZoneManualShippingApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/manual/zone/get`,
    { params }
  );
  return response.data;
};

// ✅ Add Zone
export const addZoneManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/zone/add`,
    data
  );
  return response.data;
};

// ✅ Edit Zone
export const editZoneManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/zone/edit`,
    data
  );
  return response.data;
};

// ✅ Delete Zone
export const deleteZoneManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/zone/delete`,
    data
  );
  return response.data;
};

/* ================================
   Free Shipping Rule APIs
================================= */

// ✅ Get Free Shipping Rules
export const getFreeShippingManualShippingApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/manual/free_shipping/get`,
    { params }
  );
  return response.data;
};

// ✅ Add Free Shipping Rule
export const addFreeShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/free_shipping/add`,
    data
  );
  return response.data;
};

// ✅ Edit Free Shipping Rule
export const editFreeShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/free_shipping/edit`,
    data
  );
  return response.data;
};

// ✅ Delete Free Shipping Rule
export const deleteFreeShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/free_shipping/delete`,
    data
  );
  return response.data;
};

/* ================================
   Max Shipping Charge APIs
================================= */

// ✅ Get Max Shipping Charges
export const getMaxShippingManualShippingApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/manual/max_shipping/get`,
    { params }
  );
  return response.data;
};

// ✅ Add Max Shipping Charge
export const addMaxShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/max_shipping/add`,
    data
  );
  return response.data;
};

// ✅ Edit Max Shipping Charge
export const editMaxShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/max_shipping/edit`,
    data
  );
  return response.data;
};

// ✅ Delete Max Shipping Charge
export const deleteMaxShippingManualShippingApi = async (data) => {
  const response = await userAxios.post(
    `/business_website/catalogue/shipping/manual/max_shipping/delete`,
    data
  );
  return response.data;
};

export const getShippingOptionsApi = async (params) => {
  const response = await userAxios.get(
    `/business_website/catalogue/shipping/manual/shipping_options/get`,
    { params }
  );
  return response.data;
}