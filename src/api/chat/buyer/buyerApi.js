import userAxios from "@/lib/axios/axios";

export const getBuyerChatOrdersApi = async (
  userId,
  accountTypeId,
  parentChatId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.get(
    `/buyer/chat/get_chat_orders/${userId}/${accountTypeId}/${parentChatId}/${page}?search=${search}`
  );
  return response.data; // message ordersData size
};

export const getBuyerChatOrderMessageApi = async (
  userId,
  accountTypeId,
  parentChatId,
  orderId
) => {
  const response = await userAxios.get(
    `/buyer/chat/get_order_messages/${userId}/${accountTypeId}/${parentChatId}/${orderId}`
  );
  return response.data; // message messagesData
};

export const sendBuyerOrderMessageApi = async (data) => {
  const response = await userAxios.post(`/buyer/chat/send_order_message`, data);
  return response.data; // message newMessage
};

export const getBuyerChatOrderUpdatesApi = async (
  userId,
  accountTypeId,
  parentChatId,
  orderId
) => {
  const response = await userAxios.get(
    `/buyer/chat/get_order_details/${userId}/${accountTypeId}/${parentChatId}/${orderId}`
  );
  return response.data; // message orderDetails
};

export const seenBuyerChatApi = async (
  parentChatId,
  userId,
  accountTypeId,
  page,
  search
) => {
  const response = await userAxios.patch(
    `/buyer/chat/seen_chat/${parentChatId}/${userId}/${accountTypeId}/${page}?search=${search}`
  );
  return response.data; // message chatsData
};

export const getUserParentChatsApi = async (
  userId,
  accountTypeId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.get(
    `/buyer/parent_chat/get_parent_chats/${userId}/${accountTypeId}/${page}?search=${search}`
  );
  return response.data; // message chatsData size
};

export const seenBuyerChatOrderApi = async (
  orderId,
  userId,
  accountTypeId,
  parentChatId,
  page = 1,
  search = ""
) => {
  const response = await userAxios.patch(
    `/buyer/chat/seen_chat_order/${orderId}/${userId}/${accountTypeId}/${parentChatId}/${page}?search=${search}`
  );
  return response.data; // message ordersData
};

export const getBuyerParentChatDashboardDataApi = async (
  userId,
  accountTypeId,
  parentChatId
) => {
  const response = await userAxios.get(
    `/buyer/chat/get_parent_chat_dashboard_data/${userId}/${accountTypeId}/${parentChatId}`
  );
  return response.data; // message
};