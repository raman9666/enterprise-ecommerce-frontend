import axiosInstance from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export const loginUser = async (
  payload: LoginPayload
) => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.AUTH.LOGIN,
    payload
  );

  return response.data;
};

export const registerUser = async (
  payload: RegisterPayload
) => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.AUTH.REGISTER,
    payload
  );

  return response.data;
};