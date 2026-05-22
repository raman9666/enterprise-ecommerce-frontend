import { useState } from "react";

import AdminTable from "../../components/admin/AdminTable";
import Input from "../../components/common/Input";
import PageContainer from "../../components/common/PageContainer";

type AdminOrder = {
  id: string;
  customer: string;
  amount: string;
  status: string;
  date: string;
};

const AdminOrdersPage = () => {
  const [searchText, setSearchText] = useState("");

  const orders: AdminOrder[] = [
    {
      id: "ORD-1001",
      customer: "Raman",
      amount: "₹ 84,978",
      status: "PLACED",
      date: "21 May 2026",
    },
    {
      id: "ORD-1002",
      customer: "Kiran",
      amount: "₹ 9,999",
      status: "DELIVERED",
      date: "20 May 2026",
    },
  ];

  const filteredOrders = orders.filter(
    (order) =>
      order.id.toLowerCase().includes(searchText.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns: {
    header: string;
    accessor: keyof AdminOrder;
  }[] = [
    { header: "Order ID", accessor: "id" },
    { header: "Customer", accessor: "customer" },
    { header: "Amount", accessor: "amount" },
    { header: "Status", accessor: "status" },
    { header: "Date", accessor: "date" },
  ];

  return (
  <PageContainer>
      <h1 className="text-3xl font-bold mb-6">
        Order Management
      </h1>

      <div className="mb-4 max-w-md">
        <Input
          label="Search Order"
          placeholder="Search by order id or customer"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      <AdminTable
        columns={columns}
        data={filteredOrders}
      />
    </PageContainer>
  );
};

export default AdminOrdersPage;