import userAxios from "@/lib/axios/axios";

export const acceptServiceOrderRequestApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/accept_service_order_request`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelServiceOrderApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/cancel_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const reviseServiceOrderApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/revise_service_order`,
    data
  );
  return response.data; // message orderDetails
};

export const servicerOrderMilestoneSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/milestone_seller_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const servicerOrderOneTimeSellerDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/one_time_confirm_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const serviceOrderSellerRevisionResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/response_revision`,
    data
  );
  return response.data; // message orderDetails
};

export const cancelServiceOrderBySellerApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/after_payment_cancel_service_order`,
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
    `/seller/chat/submit_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const declineRejectServiceOrderCancellationRequestApi = async (data) => {
  // const values = {
  //   orderId: orderDetails?.orderId,
  //   userId: data?._id,
  //   accountTypeId: data?.accountType?.accountTypeId?._id,
  // };
  const response = await userAxios.post(
    `/seller/chat/reject_cancellation_declaration_request`,
    data
  );
  return response.data; // message orderDetails
};

export const sendCancellationDiscussionMessageApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/send_cancellation_discussion_message`,
    data
  );
  return response.data; // message orderDetails
};

export const serviceOrderSellerRevisionEditResponseApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/seller_revision_edit_response`,
    data
  );
  return response.data; // message orderDetails
};

export const servicerOrderMilestoneSellerEditDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/servicer_order_milestone_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};

export const servicerOrderOneTimeSellerEditDeliverableApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/service_order/servicer_order_one_time_seller_edit_deliverable`,
    data
  );
  return response.data; // message orderDetails
};
