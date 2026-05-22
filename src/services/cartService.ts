import axiosInstance from "../api/axios";
import { API_ENDPOINTS } from "../constants/apiEndpoints";

type AddCartItemPayload = {
  productId: number;
  quantity: number;
};

export const getCart = async () => {
  const response = await axiosInstance.get(
    API_ENDPOINTS.CART.GET_CART
  );

  return response.data;
};

export const addItemToCart = async (
  payload: AddCartItemPayload
) => {
  const response = await axiosInstance.post(
    API_ENDPOINTS.CART.ADD_ITEM,
    payload
  );

  return response.data;
};

export const removeCartItem = async (id: number) => {
  const response = await axiosInstance.delete(
    API_ENDPOINTS.CART.REMOVE_ITEM(id)
  );

  return response.data;
};

export const clearCart = async () => {
  const response = await axiosInstance.delete(
    API_ENDPOINTS.CART.CLEAR_CART
  );

  return response.data;
};