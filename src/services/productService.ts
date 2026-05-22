import axiosInstance from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const getAllProducts = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.PRODUCTS.GET_ALL
  );

  return response.data;
};

export const getProductById = async (id: number) => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.PRODUCTS.GET_BY_ID(id)
  );

  return response.data;
};