import userAxios from "@/lib/axios/axios";

export const googleLoginApi = async (data) => {
  // const response = await userAxios.post(`/auth/google/create_token`, data);
  const response = await userAxios.post(`/auth/google/login/url`, data);
  return response.data; // message = "success"  googleLoginData
};
export const googleLogin2Api = async () => {
  const response = await userAxios.get(`/auth/google/login/url`);
  return response.data; // message = "success"  googleLoginData
};

export const getGoogleAccountsDataApi = async (accountTypeId) => {
  const response = await userAxios.get(
    `/auth/google/get_accounts/${accountTypeId}`
  );
  return response.data; // accounts
};

export const googleAccountDisconnectApi = async (data) => {
  const response = await userAxios.delete(`/auth/google/disconnect/${data?.accountId}`);
  return response.data; // message = "success"
};
