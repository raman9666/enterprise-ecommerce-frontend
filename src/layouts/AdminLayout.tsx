import { Link, Outlet } from "react-router-dom";
import { ROUTES } from "../constants/routes";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row">

      <aside className="w-full md:w-64 bg-slate-900 dark:bg-black text-white p-6">

        <h1 className="text-2xl font-bold mb-6">
          Admin Panel
        </h1>

        <nav className="flex flex-col gap-4">

          <Link
            to={ROUTES.ADMIN.DASHBOARD}
            className="hover:text-blue-300"
          >
            Dashboard
          </Link>

          <Link
            to={ROUTES.ADMIN.PRODUCTS}
            className="hover:text-blue-300"
          >
            Products
          </Link>

          <Link
            to={ROUTES.ADMIN.ORDERS}
            className="hover:text-blue-300"
          >
            Orders
          </Link>

          <Link
            to={ROUTES.HOME}
            className="hover:text-blue-300"
          >
            Go to Store
          </Link>

        </nav>
      </aside>

      <main className="flex-1 p-4 md:p-8 overflow-x-auto">
        <Outlet />
      </main>

    </div>
  );
};

export default AdminLayout;