import userAxios from "@/lib/axios/axios";

export const audioRecordingUpload = async (audioBlob) => {
  const formData = new FormData();
  formData.append('audio', audioBlob, 'recording.wav'); // Add a filename
  const response = await userAxios.post(
    "/whatsapp_audio/audio_recording_upload",
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      withCredentials: true, // If your server requires credentials like cookies
    }
  );
  // const response = await userAxios.post("/whatsapp_audio/audio_recording_upload", formData);
  return response.data; // message cloudUrl
};
