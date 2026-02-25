import userAxios from "@/lib/axios/axios";

export const createCrmInHouseOrderApi = async (data) => {
  const response = await userAxios.post(
    `/customer/crm_inhouse_order/create_crm_inhouse_order`, data
  );
  return response.data;
};

export const getCrmInhouseOrdersApi = async (filterData) => {
  const response = await userAxios.get(
    `/customer/crm_inhouse_order/get_crm_inhouse_orders`, { params: filterData }
  );
  return response.data;
};

export const getAllCustomersCrmInhouseOrdersApi = async (filterData) => {
  const response = await userAxios.get(
    `/customer/crm_inhouse_order/get_all_customers_crm_inhouse_orders`, { params: filterData }
  );
  return response.data;
};

export const getCrmInhouseOrderDetailsApi = async (orderId, customerId, accountTypeId) => {
  const response = await userAxios.get(`/customer/crm_inhouse_order/get_crm_inhouse_order_details/${orderId}/${customerId}/${accountTypeId}`);
  return response.data;
}

export const getCrmInhouseOrderPreviewDetailsApi = async (orderId) => {
  const response = await userAxios.get(`/customer/crm_inhouse_order/get_crm_inhouse_order_preview_details/${orderId}`);
  return response.data;
}

export const crmInhouseOrderUpdatePaymentMilestoneApi = async (orderId, milestoneId, data) => {
  const response = await userAxios.put(
    `/customer/crm_inhouse_order/update_payment_milestone/${orderId}/${milestoneId}`,
    data
  );
  return response.data;
};

export const crmInhouseOrderUpdateStageApi = async (orderId, stageId, data) => {
  const response = await userAxios.put(
    `/customer/crm_inhouse_order/update_pipeline_stage/${orderId}/${stageId}`,
    data
  );
  return response.data;
};

export const crmInhouseOrderSendStageWhatsappNotificationApi = async (data) => {
  const response = await userAxios.post(
    `/customer/crm_inhouse_order/send_stage_whatsapp_notification`, data
  );
  return response.data;
}

export const crmInhouseOrderSchedulePaymentNotificationApi = async (data) => {
  const response = await userAxios.post(
    `/customer/crm_inhouse_order/schedule_payment_notification`, data
  );
  return response.data;
}

export const crmInhouseOrderSendInvoiceNotificationApi = async (data) =>{
  const response = await userAxios.post(
    `/customer/crm_inhouse_order/send_invoice_notification`, data
  );
  return response.data;
}

export const deleteCrmInhouseOrderApi = async (orderId, accountTypeId) => {
  const response = await userAxios.delete(`/customer/crm_inhouse_order/delete_crm_inhouse_order/${orderId}/${accountTypeId}`);
  return response.data;
}

export const addCrmNewPaymentApi = async (data) => {
  const response = await userAxios.post(`/customer/crm_inhouse_order/add_new_payment`, data);
  return response.data;
}

export const addCustomerWithOrderApi = async (data) => {
  const response = await userAxios.post(`/customer/crm_inhouse_order/add_customer_with_order`, data);
  return response.data;
}

export const createCrmInHouseOrderStandardOrderApi = async (data) => {
  const response = await userAxios.post(
    `/customer/crm_inhouse_order/create_crm_inhouse_order_standard_order`, data
  );
  return response.data;
};

export const getCustomerDeliveryAddressApi = async (params) => {
    const response = await userAxios.get(`/customer/crm_inhouse_order/get_delivery_address`, {params});
    return response.data;
}

export const addCustomerDeliveryAddressApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/add_delivery_address`, data);
    return response.data;
}

export const updateCustomerDeliveryAddressApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/update_delivery_address`, data);
    return response.data;
}

export const deleteCustomerDeliveryAddressApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/delete_delivery_address`, data);
    return response.data;
}

export const updateCrmInhouseOrderShippingDetailsApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/update_crm_inhouse_order_shipping_details`, data);
    return response.data;
}

export const updateCrmInhouseOrderStatusApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/update_crm_inhouse_order_status`, data);
    return response.data;
}

export const cancelCrmInhouseOrderApi = async (data) => {
    const response = await userAxios.post(`/customer/crm_inhouse_order/cancel_crm_inhouse_order`, data);
    return response.data;
}

export const checkCrmOrderRefundStatusApi = async (params) => {
    const response = await userAxios.get(`/customer/crm_inhouse_order/check_crm_order_refund_status`, {params});
    return response.data;
}