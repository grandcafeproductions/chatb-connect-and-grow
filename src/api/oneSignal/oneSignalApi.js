import userAxios from "@/lib/axios/axios";

export const sendPlayerIdToBackendApi = async (data) => {
  try {
    const response = await userAxios.post(
      "/onesignal/add_onesignal_push_notification_player_id",
      data
    );
    return response?.data;
  } catch (error) {
    console.error("Error sending player ID to backend:", error);
    // throw error;
  }
};
