import userAxios from "@/lib/axios/axios";

export const getCategorysApi = async () => {
  const response = await userAxios.get("/get_categories");
  return response.data; // message categorysData
};
