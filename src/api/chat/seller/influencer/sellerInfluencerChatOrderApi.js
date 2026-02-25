import userAxios from "@/lib/axios/axios";

export const acceptInfluencerOrderRequestApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/accept_influencer_order_request`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelInfluencerOrderApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/cancel_influencer_order`,
    data
  );
  return response.data; // message orderDetails
};

export const reviseInfluencerOrderApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/revise_influencer_order`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderMilestoneSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/milestone_seller_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderOneTimeSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/one_time_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderSellerRevisionResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/response_revision`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelInfluencerOrderBySellerApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/after_payment_cancel_influencer_order`,
    data
  );
  return response.data; // message orderDetails
};

export const submitCancellationDeclarationRequestApi = async (data) => {
  // const values = {
  //   orderId: orderDetails?.orderId,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  //   values: formData,
  // };
  const response = await userAxios.post(
    `/seller/chat/influencer/submit_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const declineRejectInfluencerOrderCancellationRequestApi = async (
  data
) => {
  // const values = {
  //   orderId: orderDetails?.orderId,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  // };
  const response = await userAxios.post(
    `/seller/chat/influencer/reject_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const sendCancellationDiscussionMessageApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer/send_cancellation_discussion_message`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderSellerRevisionEditResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/seller_revision_edit_response`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderMilestoneSellerEditDeliverableApi = async (
  data
) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/influencer_order_milestone_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const influencerOrderOneTimeSellerEditDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/influencer_order/influencer_order_one_time_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};
