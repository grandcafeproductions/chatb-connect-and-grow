import userAxios from "@/lib/axios/axios";

export const getUserNotificationsDataApi = async (
  userId,
  accountTypeId,
  page = 1,
  size = 20
) => {
  const response = await userAxios.get(
    `/get_notifications/${userId}/${accountTypeId}?page=${page}&limit=${size}`
  );
  return response.data; //notificationData size
};

export const seenedNotificationApi = async (
  userId,
  accountTypeId,
  notificationId
) => {
  const response = await userAxios.patch(
    `/seen_notification/${userId}/${accountTypeId}/${notificationId}`
  );
  return response.data; // notificationData size
};
