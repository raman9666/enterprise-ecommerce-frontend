import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import AuthLayout from "../layouts/AuthLayout";
import AdminLayout from "../layouts/AdminLayout";

import ProtectedRoute from "./ProtectedRoute";
import AdminRoute from "./AdminRoute";

import { ROUTES } from "../constants/routes";
import RouteLoader from "../components/common/RouteLoader";

const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));

const HomePage = lazy(() => import("../pages/customer/HomePage"));
const ProductsPage = lazy(() => import("../pages/customer/ProductsPage"));
const ProductDetailsPage = lazy(
  () => import("../pages/customer/ProductDetailsPage")
);
const CartPage = lazy(() => import("../pages/customer/CartPage"));
const CheckoutPage = lazy(() => import("../pages/customer/CheckoutPage"));
const OrdersPage = lazy(() => import("../pages/customer/OrdersPage"));
const OrderDetailsPage = lazy(
  () => import("../pages/customer/OrderDetailsPage")
);
const WishlistPage = lazy(() => import("../pages/customer/WishlistPage"));
const ProfilePage = lazy(() => import("../pages/customer/ProfilePage"));

const AdminDashboardPage = lazy(
  () => import("../pages/admin/AdminDashboardPage")
);
const AdminProductsPage = lazy(
  () => import("../pages/admin/AdminProductsPage")
);
const AdminOrdersPage = lazy(
  () => import("../pages/admin/AdminOrdersPage")
);

const NotFoundPage = lazy(() => import("../pages/common/NotFoundPage"));

const AppRoutes = () => {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.CUSTOMER.PRODUCTS} element={<ProductsPage />} />
          <Route
            path={ROUTES.CUSTOMER.PRODUCT_DETAILS}
            element={<ProductDetailsPage />}
          />

          <Route element={<ProtectedRoute />}>
            <Route path={ROUTES.CUSTOMER.CART} element={<CartPage />} />
            <Route
              path={ROUTES.CUSTOMER.CHECKOUT}
              element={<CheckoutPage />}
            />
            <Route path={ROUTES.CUSTOMER.ORDERS} element={<OrdersPage />} />
            <Route
              path={ROUTES.CUSTOMER.ORDER_DETAILS}
              element={<OrderDetailsPage />}
            />
            <Route
              path={ROUTES.CUSTOMER.WISHLIST}
              element={<WishlistPage />}
            />
            <Route path={ROUTES.CUSTOMER.PROFILE} element={<ProfilePage />} />
          </Route>
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={ROUTES.AUTH.LOGIN} element={<LoginPage />} />
          <Route path={ROUTES.AUTH.REGISTER} element={<RegisterPage />} />
        </Route>

        <Route element={<AdminRoute />}>
          <Route element={<AdminLayout />}>
            <Route
              path={ROUTES.ADMIN.DASHBOARD}
              element={<AdminDashboardPage />}
            />
            <Route
              path={ROUTES.ADMIN.PRODUCTS}
              element={<AdminProductsPage />}
            />
            <Route path={ROUTES.ADMIN.ORDERS} element={<AdminOrdersPage />} />
          </Route>
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;