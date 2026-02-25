import userAxios from "@/lib/axios/axios";

export const createNewCampaignApi = async (data) => {
  const response = await userAxios.post("/customer/campaign/create_new_campaign", data);
  return response.data; // message campaign
};

export const updateCampaignApi = async (data) => {
  const response = await userAxios.post("/customer/campaign/update_campaign", data);
  return response.data; // message campaign
};

export const getCampaignsApi = async (filterData) => {
  const response = await userAxios.get("/customer/campaign/get_campaigns", { params: filterData });
  return response.data; // message campaigns size
};

export const duplicateCampaignApi = async (data) => {
  const response = await userAxios.post("/customer/campaign/duplicate_campaign", data);
  return response.data; // message campaign
};

export const deleteCampaignApi = async (data) => {
  const response = await userAxios.post("/customer/campaign/delete_campaign", data);
  return response.data; // message
};

export const campaignResendFailedRecipientsApi = async (data) => {
  const response = await userAxios.post("/customer/campaign/resend_failed_recipients",data);
  return response.data;
}

export const uploadWhatsappCampaignBulkCustomersDataApi = async (data) =>{
  const response = await userAxios.post("/customer/campaign/upload_whatsapp_campaign_bulk_customers",data);
  return response.data;
}

export const getWhatsappCampaignBulkDataApi = async (accountTypeId) =>{
  const response = await userAxios.get(`/customer/campaign/get_whatsapp_campaign_bulk/uploads/${accountTypeId}`);
  return response.data;
}

export const getWhatsappCampaignBulkCustomersDataApi = async (metaId) =>{
  const response = await userAxios.get(`/customer/campaign/get_whatsapp_campaign_bulk/customers/${metaId}`);
  return response.data;
}

export const renameWhatsappCampaignBulkApi = async (metaId, newName) =>{
  const response = await userAxios.patch(`/customer/campaign/rename_whatsapp_campaign_bulk/${metaId}`, {name: newName});
  return response.data;
}

export const deleteWhatsappCampaignBulkApi = async (metaId) =>{
  const response = await userAxios.delete(`/customer/campaign/delete_whatsapp_campaign_bulk/${metaId}`);
  return response.data;
}