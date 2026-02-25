import userAxios from "@/lib/axios/axios";

export const addCustomerToLeadsApi = async (data) => {
  const response = await userAxios.post("/customer/add_customer", data);
  return response.data; // message
};

export const editCustomerInfoApi = async (data) => {
  const response = await userAxios.post("/customer/edit_customer_info", data);
  return response.data; // message customerData
};

export const editRequirementsApi = async (data) => {
  const response = await userAxios.post("/customer/edit_requirements", data);
  return response.data; // message customerData
};

export const editProposalsApi = async (data) => {
  const response = await userAxios.post("/customer/edit_proposals", data);
  return response.data; // message customerData
};

export const editFollowUpsApi = async (data) => {
  const response = await userAxios.post("/customer/edit_followups", data);
  return response.data; // message customerData
};

export const updateCustomerDataApi = async (data) => {
  const response = await userAxios.post("/customer/update", data);
  return response.data; // message customerData
};

export const getCustomersDataApi = async (
  userId,
  accountTypeId,
  filterData = { page: 1 }
) => {
  const response = await userAxios.get(
    `/customer/get_customers/${userId}/${accountTypeId}`,
    { params: filterData }
  );
  return response.data; // message customersData
};

export const getCustomerLeadDetailsApi = async (
  userId,
  accountTypeId,
  customerLeadId
) => {
  const response = await userAxios.get(
    `/customer/get_customer_lead_details/${userId}/${accountTypeId}/${customerLeadId}`
  );
  return response.data; // message customerData
};

export const uploadLoadSharedProposalDataApi = async (data) => {
  const response = await userAxios.post(
    "/customer/upload_lead_sharedProposal",
    data
  );
  return response.data; // message
};

export const seenCustomerChatApi = async (
  customerId,
  userId,
  accountTypeId,
  page
) => {
  const response = await userAxios.patch(
    `/customer/seen_chat/${customerId}/${userId}/${accountTypeId}?page=${page}`
  );
  return response.data; // message customersData
};

export const getCustomerSharedProposalsDataApi = async (
  userId,
  accountTypeId,
  customerLeadId,
  page
) => {
  const response = await userAxios.get(
    `/customer/get_customer_shared_proposals_data/${userId}/${accountTypeId}/${customerLeadId}?page=${page}`
  );
  return response.data; // message proposalsData
};

export const addCustomerProposalFeedbackDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/add_customer_proposal_feedback`,
    data
  );
  return response.data; // message
};

export const deleteCustomerProposalApi = async (data) => {
  const response = await userAxios.post(
    `/customer/delete_customer_proposal`,
    data
  );
  return response.data; // message
};

export const addServiceProposalDataApi = async (data) => {
  const response = await userAxios.post(`/add_service_proposal_details`, data);
  return response.data; // message  proposalId
};

export const getServiceProposalDataApi = async (proposalId, viewMode = "") => {
  const response = await userAxios.get(
    `/get_service_proposal_details/${proposalId}`,
    {
      params: {
        viewMode: viewMode,
      },
    }
  );
  return response.data; // message  proposalDataPreview
};

export const shareWhatsappServiceProposalDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/share_business_proposal_details`,
    data
  );
  return response.data; // message
};

export const saveServiceProposalApi = async (data) => {
  const response = await userAxios.post(
    `/customer/save_business_proposal_details`,
    data
  );
  return response.data; // message
};

export const createOrderFromProposalApi = async (data) => {
  const response = await userAxios.post(`/create_order_from_proposal`, data);
  return response.data; // message
};

export const updateCustomerImageApi = async (data) => {
  const response = await userAxios.post(`/update_customer_image`, data);
  return response.data; // message
};

export const getCustomerCategorysApi = async (userId, accountTypeId) => {
  const response = await userAxios.get(
    `/customer/get_customer_categorys/${userId}/${accountTypeId}`
  );
  return response.data; // message categories
};

export const getFollowupsGuestEmailsApi = async (userId, accountTypeId) => {
  const response = await userAxios.get(
    `/customer/get_followups_guest_emails/${userId}/${accountTypeId}`
  );
  return response.data; // message guestEmails;
};

export const getCustomerContactCategoryApi = async () => {
  const response = await userAxios.get(`/customer/get_customers_categories`);
  return response.data;
};

export const getCustomerContactCategorySubCategoriesApi = async (
  selectedCategoryId,
  userId,
  accountTypeId
) => {
  const response = await userAxios.get(
    `/customer/get_customers_sub_categories/${selectedCategoryId}?userId=${userId}&accountTypeId=${accountTypeId}`
  );
  return response.data;
};

export const updateCustomerCategoryDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/update_category_details`,
    data
  );
  return response.data; // message
};

export const addCustomerSubcategoryApi = async (data) => {
  const response = await userAxios.post(
    `/customer/add_customer_custom_subcategory`,
    data
  );
  return response.data; // message
};

export const getAllFollowupsApi = async (filterData) => {
  // const filterOptions = {
  //   page: page,
  //   search: debouncedSearch,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  // };
  const response = await userAxios.get(`/customer/get_all_followups`, {
    params: filterData,
  });
  return response.data; //followUps size message
};

export const saveCreateCrmOrderDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/save_create_crm_order_data`,
    data
  );
  return response.data; // message createCrmOrderData
};

export const getCrmOrdersDataApi = async (filterData) => {
  const response = await userAxios.get(`/customer/get_crm_orders`, {
    params: filterData,
  });
  return response.data;
};

export const downloadCreateCrmOrderDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/download_crm_order_data`,
    // `/gateway/pdf/download_crm_order_data`,
    data
  );
  return response.data;
};

export const shareToWhatsappCreateCrmOrderDataApi = async (data) => {
  const response = await userAxios.post(
    `/customer/share_to_whatsapp_crm_order_data`,
    data
  );
  return response.data; // message
};

export const getAllCrmOrdersDataApi = async (filterData) => {
  const response = await userAxios.get(`/customer/get_all_crm_orders`, {
    params: filterData,
  });
  return response.data;
};

export const downloadServiceProposalApi = async (data) => {
  const response = await userAxios.post(
    `/customer/download_service_proposal`,
    data
  );
  return response.data;
};

export const saveServiceProposalAsTemplateApi = async (data) => {
  const response = await userAxios.post(
    `/customer/save_service_proposal_as_template`,
    data
  );
  return response.data; // message
};

export const getServiceProposalTemplatesApi = async (accountTypeId) => {
  const response = await userAxios.get(
    `/customer/get_service_proposal_templates/${accountTypeId}`
  );
  return response.data;
};

export const updateServiceProposalTemplateApi = async (data) => {
  const response = await userAxios.post(
    `/customer/update_service_proposal_template`,
    data
  );
  return response.data; // message
};

export const deleteServiceProposalTemplateApi = async (data) => {
  const response = await userAxios.post(
    `/customer/delete_service_proposal_template`,
    data
  );
  return response.data; // message
};

export const addServiceProposalCommentApi = async (data) => {
  const response = await userAxios.post(`/add_service_proposal_comment`, data);
  return response.data; // message
};

export const addServiceProposalCommentReplyApi = async (data) => {
  const response = await userAxios.post(
    `/add_service_proposal_comment_reply`,
    data
  );
  return response.data;
};

export const getAllCustomersActivityApi = async (params) => {
  const response = await userAxios.get(
    `/customer/customer_activity/get_all_customers_activities`,
    { params }
  );
  return response.data;
};

export const addCustomerActivityApi = async (data) => {
  const response = await userAxios.post(
    `/customer/customer_activity/add_activity`,
    data
  );
  return response.data;
};

export const editCustomerActivityApi = async (activityId, data) => {
  const response = await userAxios.post(
    `/customer/customer_activity/update_activity/${activityId}`,
    data
  );
  return response.data;
};

export const deleteCustomerActivityApi = async (activityId) => {
  const response = await userAxios.post(
    `/customer/customer_activity/delete_activity/${activityId}`
  );
  return response.data;
};

export const deleteCustomerDataApi = async (data) => {
  const response = await userAxios.post("/customer/delete_customer_data", data);
  return response.data;
};

export const unblockWhatsappCustomerApi = async (data) => {
  const response = await userAxios.post(
    "/customer/unblock_whatsapp_customer",
    data
  );
  return response.data;
};

export const blockWhatsappCustomerApi = async (data) => {
  const response = await userAxios.post(
    "/customer/block_whatsapp_customer",
    data
  );
  return response.data;
};

export const getCrmOrderLastInvoiceNumberApi = async (accountTypeId) => {
  const response = await userAxios.get(
    `/customer/get_crm_order_last_invoice_number/${accountTypeId}`
  );
  return response.data;
};

export const getCustomerWhatsappFollowupsApi = async (
  accountTypeId,
  customerId
) => {
  const response = await userAxios.get(
    `/customer/get_customer_whatsapp_followups/${accountTypeId}/${customerId}`
  );
  return response.data; // followUps
};

export const cancelWhatsappFollowupApi = async (data) => {
  const response = await userAxios.post(
    `/customer/cancel_whatsapp_followup`,
    data
  );
  return response.data; // message
};

export const deleteWhatsappFollowupApi = async (data) => {
  const response = await userAxios.post(
    `/customer/delete_whatsapp_followup`,
    data
  );
  return response.data;
};

export const getCrmCustomersEmailSuggestionsApi = async (data) => {
  const response = await userAxios.get(
    `/customer/get_crm_customers_email_suggestions`,
    {
      params: data,
    }
  );
  return response.data;
};

export const getCrmInvoicePreviewDataApi = async (id) => {
  const response = await userAxios.get(`/customer/get_crm_invoice_data/${id}`);
  return response.data; // message data
};

export const seenCRMWhatsappChatApi = async (data) => {
  const response = await userAxios.post(
    `/customer/seen_crm_whatsapp_chat`,
    data
  );
  return response.data;
};

export const seenCRMWebChatApi = async (data) => {
  const response = await userAxios.post(`/customer/seen_crm_web_chat`, data);
  return response.data;
};

export const seenCRMFacebookChatApi = async (data) => {
  const response = await userAxios.post(
    `/customer/seen_crm_facebook_chat`,
    data
  );
  return response.data;
};

export const seenCRMInstagramChatApi = async (data) => {
  const response = await userAxios.post(
    `/customer/seen_crm_instagram_chat`,
    data
  );
  return response.data;
};

export const seenCRMCallApi = async (data) => {
  const response = await userAxios.post(`/customer/seen_crm_call`, data);
  return response.data;
};

export const getCrmCustomerCallsApi = async (params) => {
  const response = await userAxios.get(`/customer/get_calls`, { params });
  return response.data;
};

export const updateCustomerTeamMemberAssignApi = async (data) => {
  const response = await userAxios.post(
    `/customer/update_customer_team_member_assign`,
    data
  );
  return response.data;
};
