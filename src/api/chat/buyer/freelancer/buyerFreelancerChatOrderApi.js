import userAxios from "@/lib/axios/axios";

export const freelancerOneTimeOnlinePaymentInitiateApi = async (data) => {
  const response = await userAxios.post(
    `/payments/freelancer/one_time_payment`,
    data
  );
  return response.data; // message options
};

export const freelancerOrderOneTimeBuyerConfirmDeliverablesApi = async (
  data
) => {
  const response = await userAxios.post(
    `/buyer/chat/freelancer/one_time_payment_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderRequestRevisionApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/freelancer/request_revision`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerMilestoneOnlinePaymentInitiateApi = async (data) => {
  const response = await userAxios.post(`/payments/freelancer/milestone_payment`, data);
  return response.data; // message options
};

export const freelancerOrderMilestoneBuyerConfirmDeliverablesApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/freelancer/milestone_buyer_confirm_deliverable`, data);
  return response.data; // message orderDetails
};

export const cancelFreelancerOrderApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/freelancer/cancel_order`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelFreelancerOrderByBuyerApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/freelancer/after_payment_cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const submitFreelancerReviewApi = async (data) =>{
  const response = await userAxios.post(`/buyer/chat/freelancer/submit_service_review`, data );
  return response.data; // message orderDetails
}