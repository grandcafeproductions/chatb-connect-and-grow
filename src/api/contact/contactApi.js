import userAxios from "@/lib/axios/axios";

export const submitContactUsApi = async (data) => {
  const response = await userAxios.post("/contact_us", data);
  return response.data; // message
};
