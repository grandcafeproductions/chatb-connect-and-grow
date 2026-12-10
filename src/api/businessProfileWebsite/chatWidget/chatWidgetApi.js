import customerAxios from "@/lib/axios/customerAxios";

export const businessProfileWebsiteVerifySessionOnServer = async (data) => {
    const response = await customerAxios.post(`/business_profile_website/chat_widget/check_verification`, data);
    return response.data; 
}

export const businessProfileWebsiteChatWidgetSendPhoneNumberOtpApi = async (data) => {
    const response = await customerAxios.post(`/business_profile_website/chat_widget/send_phone_number_otp`, data);
    return response.data;
}

export const businessProfileWebsiteChatWidgetVerifyPhoneNumberOtpApi = async (data) => {
    const response = await customerAxios.post(`/business_profile_website/chat_widget/verify_phone_number_otp`, data);
    return response.data;
}