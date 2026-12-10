import userAxios from "@/lib/axios/axios";

export const serviceSingleBankTransferApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/service_order/payment/one_time_payment_bank_transfer`, data);
  return response.data; // message orderDetails
};

export const serviceMilestoneBankTransferApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/service_order/payment/milestone_payment_bank_transfer`, data);
  return response.data; // message orderDetails
};

export const servicerOrderMilestoneBuyerConfirmDeliverablesApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/service_order/milestone_buyer_confirm_deliverable`, data);
  return response.data; // message orderDetails
};

export const servicerOrderOneTimeBuyerConfirmDeliverablesApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/service_order/one_time_payment_confirm_deliverable`, data);
  return response.data; // message orderDetails
};

export const serviceMilestoneOnlinePaymentInitiateApi = async (data) => {
  const response = await userAxios.post(`/payments/service/milestone_payment`, data);
  return response.data; // message options
};

export const serviceOneTimeOnlinePaymentInitiateApi = async (data) =>{
  const response = await userAxios.post(`/payments/service/one_time_payment`, data);
  return response.data; // message options
}

export const serviceOrderRequestRevisionApi = async (data) =>{
  const response = await userAxios.post(`/buyer/chat/service_order/request_revision`, data);
  return response.data; // message orderDetails
}

export const cancelServiceOrderByBuyerApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/after_payment_cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelServiceOrderApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const submitServiceReviewApi = async (data) =>{
  const response = await userAxios.post(`/buyer/chat/service_order/submit_service_review`, data );
  return response.data; // message orderDetails
}