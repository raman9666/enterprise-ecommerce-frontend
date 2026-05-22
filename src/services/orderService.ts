import axiosInstance from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

export const getMyOrders = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ORDERS.GET_MY_ORDERS
  );

  return response.data;
};

export const placeOrder = async () => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.ORDERS.PLACE_ORDER
  );

  return response.data;
};

export const getOrderById = async (id: number) => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.ORDERS.GET_BY_ID(id)
  );

  return response.data;
};