// import axios from "axios";
// import { refreshAccessTokenApi } from "@/api/auth/auth"; // your refresh API

// const baseBackendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";
// const userPath = ""; // adjust as needed

// const createRoleSpecificAxiosInstance = (tokenName, rolePath) => {
//   const instance = axios.create({
//     baseURL: `${baseBackendUrl}${rolePath}`,
//     timeout: 20000,
//     withCredentials: true,
//     headers: { "Content-Type": "application/json" },
//   });

//   // Request interceptor: attach access token
//   instance.interceptors.request.use((config) => {
//     const token = localStorage.getItem(tokenName);
//     if (token) config.headers.Authorization = `Bearer ${token}`;
//     return config;
//   });

//   // Response interceptor: handle 401 + refresh token
//   instance.interceptors.response.use(
//     (response) => response,
//     async (error) => {
//       const originalRequest = error.config;
//       const status = error?.response?.status;

//       // Only handle 401 once per request
//       if (status === 401 && !originalRequest._retry) {
//         originalRequest._retry = true;
//         try {
//           // const data = await refreshAccessTokenApi(); // call refresh API
//           const newAccessToken = data.accessToken;

//           // Save in Redux & localStorage
//           localStorage.setItem(tokenName, newAccessToken);

//           // Retry the original request with new token
//           originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
//           return instance(originalRequest);
//         } catch (refreshError) {
//           console.error("Refresh token failed:", refreshError);
//           localStorage.removeItem(tokenName);
//           window.location.assign("/logout"); // redirect to login
//         }
//       }

//       logError(error, store);
//       return Promise.reject(error);
//     }
//   );

//   return instance;
// };

// const userAxios = createRoleSpecificAxiosInstance("accessToken", userPath);
import axios from "axios";
import { refreshAccessTokenApi } from "@/api/auth/auth";
import { snackbarBus } from "@/utils/snackbarBus";

const baseBackendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "";

export const publicAxios = axios.create({
  baseURL: baseBackendUrl,
  withCredentials: false,
  headers: {
    "Content-Type": "application/json",
    timeout: 1000,
  },
});

const userAxios = axios.create({
  baseURL: baseBackendUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    timeout: 1000,
  },
});

// -----------------------
// REQUEST INTERCEPTOR
// -----------------------
userAxios.interceptors.request.use(
  (config) => {
    let token = null;

    if (typeof window !== "undefined") {
      token = localStorage.getItem("userAccessToken");
    }
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    if (token) {
      delete config.requireAuthHeader;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// -----------------------
// RESPONSE INTERCEPTOR (Promise-based refresh)
// -----------------------
let refreshPromise = null;

userAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const responseError = error.response;
    const reqUrl = (originalRequest?.url || "").toString();
    const errorData = responseError?.data;
    const isBrowser = typeof window !== "undefined";

    if (responseError?.status === 403 && errorData.code === "INSUFFICIENT_PERMISSION") {
      // Check if we should show modal or snackbar
      const shouldShowModal = originalRequest?._handlePermissionError !== false;

      if (shouldShowModal) {
        // Emit permission error for modal display
        // snackbarBus.emit({
        //   type: "PERMISSION_ERROR",
        //   data: {
        //     ...errorData,
        //     showModal: true
        //   }
        // }, "permission_error");
      } else {
        // Fallback to regular snackbar
        // snackbarBus.emit(
        //   errorData?.message || "You don't have permission to perform this action.",
        //   "error"
        // );
      }

      return Promise.reject(error);
    }
    else if (responseError?.status === 401) {
      // Avoid referencing browser-only APIs during SSR.
      if (!isBrowser) {
        return Promise.reject(error);
      }

      const code = responseError?.data?.code;
      if (
        code === "NO_TOKEN" ||
        code === "ACCOUNT_INACTIVE" ||
        code === "USER_NOT_FOUND" ||
        code === "TOKEN_INVALID" ||
        code === "TOKEN_ERROR" ||
        code === "SESSION_CHANGED"
      ) {
        // console.log("Refresh prevented due to:", code);
        // snackbarBus.emit(responseError.data.message, "error");
        localStorage.removeItem("userAccessToken");
        window.location.assign("/logout");
        return Promise.reject(error);
      }
      if (!originalRequest._retry && code === "TOKEN_EXPIRED") {
        originalRequest._retry = true;

        if (refreshPromise) {
          try {
            const token = await refreshPromise;
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return userAxios(originalRequest);
          } catch (err) {
            return Promise.reject(err);
          }
        }

        refreshPromise = refreshAccessTokenApi()
          .then((data) => {
            const newToken = data.accessToken;
            localStorage.setItem("userAccessToken", newToken);
            return newToken;
          })
          .catch((err) => {
            localStorage.removeItem("userAccessToken");
            if (!reqUrl.includes("logout")) {
              window.location.assign("/logout");
            }
            throw err;
          })
          .finally(() => {
            refreshPromise = null;
          });

        try {
          const token = await refreshPromise;
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return userAxios(originalRequest);
        } catch (err) {
          return Promise.reject(err);
        }
      } else {
        // Second 401, logout user
        localStorage.removeItem("userAccessToken");
        window.location.assign("/logout");
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

userAxios.noPermissionModal = function (config) {
  return this({ ...config, handlePermissionError: false });
};
export default userAxios;
