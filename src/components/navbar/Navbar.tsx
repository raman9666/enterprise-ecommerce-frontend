import { useState } from "react";
import { Link } from "react-router-dom";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import { logout } from "../../features/auth/authSlice";
import { useTheme } from "../../context/ThemeContext";

import { ROUTES } from "../../constants/routes";
import useAppNavigation from "../../hooks/useAppNavigation";

const Navbar = () => {
  const dispatch = useAppDispatch();
  const navigation = useAppNavigation();

  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  const { isAuthenticated, user } = useAppSelector(
    (state) => state.auth
  );

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const wishlistCount = wishlistItems.length;

  const handleLogout = () => {
    dispatch(logout());
    navigation.goToLogin();
  };

  return (
    <nav className="bg-white dark:bg-slate-900 shadow-sm border-b dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <Link
            to={ROUTES.HOME}
            className="text-3xl font-bold text-blue-600"
          >
            E-Shop
          </Link>

          <button
            className="md:hidden text-2xl dark:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium dark:text-white">
            <Link to={ROUTES.HOME} className="hover:text-blue-600 transition">
              Home
            </Link>

            <Link to={ROUTES.CUSTOMER.PRODUCTS} className="hover:text-blue-600 transition">
              Products
            </Link>

            <Link to={ROUTES.CUSTOMER.WISHLIST} className="hover:text-blue-600 transition">
              Wishlist ({wishlistCount})
            </Link>

            <Link to={ROUTES.CUSTOMER.CART} className="hover:text-blue-600 transition">
              Cart ({cartCount})
            </Link>

            <Link to={ROUTES.CUSTOMER.ORDERS} className="hover:text-blue-600 transition">
              Orders
            </Link>

            <Link to={ROUTES.CUSTOMER.PROFILE} className="hover:text-blue-600 transition">
              Profile
            </Link>

            {user?.role === "ADMIN" && (
              <Link
                to={ROUTES.ADMIN.DASHBOARD}
                className="hover:text-blue-600 transition"
              >
                Admin
              </Link>
            )}

            <button
              onClick={toggleTheme}
              className="border dark:border-slate-600 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              {theme === "light" ? "🌙" : "☀️"}
            </button>

            {isAuthenticated ? (
              <>
                <span className="text-gray-600 dark:text-gray-300">
                  Hi, {user?.name}
                </span>

                <button
                  onClick={handleLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to={ROUTES.AUTH.LOGIN}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden flex flex-col gap-4 mt-4 text-sm font-medium dark:text-white">
            <Link to={ROUTES.HOME}>Home</Link>
            <Link to={ROUTES.CUSTOMER.PRODUCTS}>Products</Link>
            <Link to={ROUTES.CUSTOMER.WISHLIST}>
              Wishlist ({wishlistCount})
            </Link>
            <Link to={ROUTES.CUSTOMER.CART}>
              Cart ({cartCount})
            </Link>
            <Link to={ROUTES.CUSTOMER.ORDERS}>Orders</Link>
            <Link to={ROUTES.CUSTOMER.PROFILE}>Profile</Link>

            {user?.role === "ADMIN" && (
              <Link to={ROUTES.ADMIN.DASHBOARD}>
                Admin
              </Link>
            )}

            <button
              onClick={toggleTheme}
              className="border dark:border-slate-600 px-3 py-2 rounded-lg"
            >
              {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
            </button>

            {isAuthenticated ? (
              <button
                onClick={handleLogout}
                className="bg-red-600 text-white px-4 py-2 rounded-lg"
              >
                Logout
              </button>
            ) : (
              <Link
                to={ROUTES.AUTH.LOGIN}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center"
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;