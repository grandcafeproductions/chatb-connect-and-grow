import userAxios from "@/lib/axios/axios";

export const getSellerChatOrdersApi = async (
  userId,
  accountTypeId,
  parentChatId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.get(
    `/seller/chat/get_chat_orders/${userId}/${accountTypeId}/${parentChatId}/${page}?search=${search}`
  );
  return response.data; // message ordersData size
};

export const getSellerChatOrderMessageApi = async (
  userId,
  accountTypeId,
  parentChatId,
  orderId
) => {
  const response = await userAxios.get(
    `/seller/chat/get_order_messages/${userId}/${accountTypeId}/${parentChatId}/${orderId}`
  );
  return response.data; // message messagesData
};

export const sendSellerOrderMessageApi = async (data) => {
  const response = await userAxios.post(
    `/seller/chat/send_order_message`,
    data
  );
  return response.data; // message newMessage
};

export const getSellerChatOrderUpdatesApi = async (
  userId,
  accountTypeId,
  parentChatId,
  orderId
) => {
  const response = await userAxios.get(
    `/seller/chat/get_order_details/${userId}/${accountTypeId}/${parentChatId}/${orderId}`
  );
  return response.data; // message orderDetails
};

export const seenSellerChatApi = async (
  parentChatId,
  userId,
  accountTypeId,
  page,
  search
) => {
  const response = await userAxios.patch(
    `/seller/chat/seen_chat/${parentChatId}/${userId}/${accountTypeId}/${page}?search=${search}`
  );
  return response.data; // message chatsData
};

export const getSellerParentChatsApi = async (
  userId,
  accountTypeId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.get(
    `/seller/chat/get_seller_parent_chats/${userId}/${accountTypeId}/${page}?search=${search}`
  );
  return response.data; // message chatsData size
};

export const seenSellerChatOrderApi = async (
  orderId,
  userId,
  accountTypeId,
  parentChatId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.patch(
    `/seller/chat/seen_chat_order/${orderId}/${userId}/${accountTypeId}/${parentChatId}/${page}?search=${search}`
  );
  return response.data; // message ordersData
};

export const getSellerParentChatDashboardDataApi = async (
  userId,
  accountTypeId,
  parentChatId
) => {
  const response = await userAxios.get(
    `/seller/chat/get_parent_chat_dashboard_data/${userId}/${accountTypeId}/${parentChatId}`
  );
  return response.data; // message
};

export const updateTheatersOrderItemsActionApi = async (data) => {
  const response = await userAxios.post('/seller/chat/order_update_theater_order_items', data);
  return response.data;
};

export const updateTheatersOrderItemsCancelApi = async (data) => {
  const response = await userAxios.post('/seller/chat/order_update_order_items_cancel', data);
  return response.data;
};
