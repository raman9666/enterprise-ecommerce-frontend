export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
  },

  PRODUCTS: {
    GET_ALL: "/products",
    GET_BY_ID: (id: number) => `/products/${id}`,
    CREATE: "/products",
    UPDATE: (id: number) => `/products/${id}`,
    DELETE: (id: number) => `/products/${id}`,
  },

  ORDERS: {
    GET_MY_ORDERS: "/orders/my-orders",
    PLACE_ORDER: "/orders",
    GET_BY_ID: (id: number) => `/orders/${id}`,
  },

  CART: {
    GET_CART: "/cart",
    ADD_ITEM: "/cart/items",
    REMOVE_ITEM: (id: number) => `/cart/items/${id}`,
    CLEAR_CART: "/cart/clear",
  },
};