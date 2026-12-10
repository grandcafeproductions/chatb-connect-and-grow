import userAxios from "@/lib/axios/axios";

export const reviseFreelancerOrderApi = async (data) => {
  const response = await userAxios.patch(
    "/seller/chat/freelancer/revise_freelancer_order",
    data
  );
  return response.data; // message orderDetails
};

export const sellerCancelFreelancerOrderApi = async (data) => {
  const response = await userAxios.post(
    "/seller/chat/freelancer/cancel_order",
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderOneTimeSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/one_time_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderOneTimeSellerEditDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/servicer_order_one_time_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderMilestoneSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/milestone_seller_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderMilestoneSellerEditDeliverableApi = async (
  data
) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/servicer_order_milestone_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderSellerRevisionResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/response_revision`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerOrderSellerRevisionEditResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/seller_revision_edit_response`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelFreelancerOrderApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/cancel_order`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelFreelancerOrderBySellerApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/after_payment_cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const submitFreelancerCancellationDeclarationRequestApi = async (
  data
) => {
  // const values = {
  //   orderId: orderDetails?.orderId,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  //   values: formData,
  // };
  const response = await userAxios.post(
    `/seller/chat/freelancer/submit_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerDeclineRejectServiceOrderCancellationRequestApi = async (
  data
) => {
  // const values = {
  //   orderId: orderDetails?.orderId,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  // };
  const response = await userAxios.post(
    `/seller/chat/freelancer/reject_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const freelancerSendCancellationDiscussionMessageApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/freelancer/send_cancellation_discussion_message`,
    data
  );
  return response.data; // message orderDetails
};
