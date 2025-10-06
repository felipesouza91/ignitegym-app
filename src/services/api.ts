import { storageGetToken } from "@src/storage/storage.token";
import { AppError } from "@src/utils/AppError";
import axios, { AxiosError, AxiosInstance } from "axios";

type SignOut = () => void;

type PromiseType = {
  onSuccess: (token: string) => void;
  onFailure: (error: AxiosError) => void;
};

type ApiInstanceProps = AxiosInstance & {
  registerInterceptTokenManager: (signOut: SignOut) => () => void;
};

const api = axios.create({
  baseURL: "http://192.168.0.30",
}) as ApiInstanceProps;

let failedQueue: PromiseType[] = [];
let isRefreshing = false;

api.registerInterceptTokenManager = (signOut) => {
  const interceptTokenManage = api.interceptors.response.use(
    (response) => {
      if (response.config.url === "/auth/token") {
        response.config.headers.Authorization = `Bearer ${response.data.token}`;
      }
      return response;
    },
    async (requestError) => {
      if (requestError?.response?.status === 401) {
        if (requestError.response.data?.details === "Token expired") {
          const { refreshToken } = await storageGetToken();
          if (!refreshToken) {
            signOut();
            return Promise.reject(requestError);
          }
          const originalRequestConfig = requestError.config;
          if (isRefreshing) {
            return new Promise((resolve, reject) => {
              failedQueue.push({
                onSuccess: (token: string) => {
                  originalRequestConfig.headers.Authorization = `Bearer ${token}`;
                  resolve(originalRequestConfig);
                },
                onFailure: (error: AxiosError) => {
                  reject(error);
                },
              });
            });
          }
          isRefreshing = true;
        }
        signOut();
      }

      if (requestError.response && requestError.response.data) {
        return Promise.reject(new AppError(requestError.response.data.details));
      }
      return Promise.reject(requestError);
    },
  );

  return () => {
    api.interceptors.response.eject(interceptTokenManage);
  };
};

export default api;
