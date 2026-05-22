import { ROUTES } from "../constants/routes";
import { useNavigate } from "react-router-dom";

const useAppNavigation = () => {
  const navigate = useNavigate();

  return {
    goToHome: () =>
      navigate(ROUTES.HOME),

    goToLogin: () =>
      navigate(ROUTES.AUTH.LOGIN),

    goToRegister: () =>
      navigate(ROUTES.AUTH.REGISTER),

    goToProducts: () =>
      navigate(ROUTES.CUSTOMER.PRODUCTS),

    goToCart: () =>
      navigate(ROUTES.CUSTOMER.CART),

    goToCheckout: () =>
      navigate(ROUTES.CUSTOMER.CHECKOUT),

    goToOrders: () =>
      navigate(ROUTES.CUSTOMER.ORDERS),

    goToProfile: () =>
      navigate(ROUTES.CUSTOMER.PROFILE),

    goToAdminDashboard: () =>
      navigate(ROUTES.ADMIN.DASHBOARD),

    goToAdminProducts: () =>
      navigate(ROUTES.ADMIN.PRODUCTS),

    goToAdminOrders: () =>
      navigate(ROUTES.ADMIN.ORDERS),
  };
};

export default useAppNavigation;