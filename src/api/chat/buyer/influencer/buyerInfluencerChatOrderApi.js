import userAxios from "@/lib/axios/axios";

export const influencerOneTimeOnlinePaymentInitiateApi = async (data) => {
  const response = await userAxios.post(
    `/payments/influencer/one_time_payment`,
    data
  );
  return response.data; // message options
};

export const influencerOrderOneTimeBuyerConfirmDeliverablesApi = async (
  data
) => {
  const response = await userAxios.post(
    `/buyer/chat/influencer/one_time_payment_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderRequestRevisionApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/influencer/request_revision`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerMilestoneOnlinePaymentInitiateApi = async (data) => {
  const response = await userAxios.post(`/payments/influencer/milestone_payment`, data);
  return response.data; // message options
};

export const influencerOrderMilestoneBuyerConfirmDeliverablesApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/influencer/milestone_buyer_confirm_deliverable`, data);
  return response.data; // message orderDetails
};

export const cancelInfluencerOrderApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/influencer/cancel_order`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelInfluencerOrderByBuyerApi = async (data) => {
  const response = await userAxios.post(
    `/buyer/chat/influencer/after_payment_cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const submitInfluencerReviewApi = async (data) =>{
  const response = await userAxios.post(`/buyer/chat/influencer/submit_service_review`, data );
  return response.data; // message orderDetails
}