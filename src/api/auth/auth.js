import userAxios from "@/lib/axios/axios";
import {refreshAxios} from "@/lib/axios/refreshAxios"
import { snackbarBus } from "@/utils/snackbarBus";
export const signupApi = async (data) => {
  // agencyName: "",
  // location: "",
  // phoneNumber: "",
  // fullName: "",
  // email: "",
  // password: "",
  const response = await userAxios.post("/signup", data);
  return response.data; // message
};

export const signupOtpVerificationApi = async (data) => {
  const response = await userAxios.post("/signup_otp_verification", data);
  return response.data; // message ="OTP verified" userData
};

export const loginApi = async (data) => {
  const response = await userAxios.post("/login", data);
  return response.data; // message = "success" userData
};

export const refreshAccessTokenApi = (sessionType = 'user') => {
  
  return new Promise((resolve, reject) => {
    refreshAxios
      .post("/auth/user_reauth", {} , {
    headers: { 'X-Session-Type': sessionType },
  })
      .then((response) => {
        if (response.status !== 200 || !response.data.accessToken) {
          const error = new Error("Refresh token invalid");
          error.response = response;
          reject(error);
        } else {
          resolve(response.data);
        }
      })
      .catch((error) => {
           snackbarBus.emit(error.response.data.message, "error");
        
        console.error("Failed to refresh token:", error.response);
        reject(error);
      });
  });
};

export const forgotPasswordGenarateOtpApi = async (data) => {
  const response = await userAxios.post("/forgot_password/generate_otp", data);
  return response.data; // message = "Genareted phone number Otp"
};

export const forgotPasswordOtpVerificationApi = async (data) => {
  const response = await userAxios.post(
    "/forgot_password/otp_verification",
    data
  );
  return response.data; // message , userData
};

export const forgotResetPasswordApi = async (data) => {
  const response = await userAxios.post(
    "/forgot_password/reset_password",
    data
  );
  return response.data; // message ,
};

export const resendOtpApi = async (phone) => {
  const response = await userAxios.get(`/resend_otp/${phone}`);
  return response.data; // message ,
};

export const userLogoutApi = async (data) => {
  const response = await userAxios.post("/logout", data);
  return response.data; // message ,
};



export const deleteUserAccountApi = async (data) => {
  const response = await userAxios.post("/delete_user_account", data);
  return response.data; // message ,
};
