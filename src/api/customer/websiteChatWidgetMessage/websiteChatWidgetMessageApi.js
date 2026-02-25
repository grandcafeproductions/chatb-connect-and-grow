import userAxios from "@/lib/axios/axios";

export const getWebsiteChatWidgetMessagesApi = async (params) => {
  const response = await userAxios.get(
    `/customer/crm_website_customer/get_website_chat_widget_messages`,
    { params }
  );
  return response.data;
};

export const sendWebsiteChatWidgetProviderMessageApi = async (data) => {
  const response = await userAxios.post(
    `/customer/crm_website_customer/send_website_chat_widget_provider_message`,
    data
  );
  return response.data;
}
