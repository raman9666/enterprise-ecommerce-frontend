import { useState } from "react";
import toast from "react-hot-toast";

import Input from "../../components/common/Input";
import ConfirmModal from "../../components/common/ConfirmModal";
import ProductForm from "../../components/product/ProductForm";
import ProductTableRow from "../../components/admin/ProductTableRow";

import type { AdminProduct } from "../../types/adminProductTypes";
import useDebounce from "../../hooks/useDebounce";
import PageContainer from "../../components/common/PageContainer";

const AdminProductsPage = () => {
  const [searchText, setSearchText] = useState("");
  const debouncedSearchText = useDebounce(searchText, 500);

  const [deleteModalOpen, setDeleteModalOpen] =
    useState(false);

  const [selectedProductId, setSelectedProductId] =
    useState<number | null>(null);

  const [selectedProduct, setSelectedProduct] =
    useState<AdminProduct | null>(null);

  const products: AdminProduct[] = [
    {
      id: 1,
      name: "iPhone 15",
      description: "Apple mobile",
      category: "Mobiles",
      price: "79999",
      stock: "15",
      imageUrl:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      id: 2,
      name: "MacBook Pro",
      description: "Apple laptop",
      category: "Laptops",
      price: "149999",
      stock: "8",
      imageUrl:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    },
    {
      id: 3,
      name: "Headphones",
      description: "Wireless headphones",
      category: "Accessories",
      price: "4999",
      stock: "30",
      imageUrl:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  const filteredProducts = products.filter((product) =>
    product.name
      .toLowerCase()
      .includes(debouncedSearchText.toLowerCase())
  );

  const handleDeleteClick = (id: number) => {
    setSelectedProductId(id);

    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    toast.success(
      `Product ${selectedProductId} deleted successfully`
    );

    setDeleteModalOpen(false);

    setSelectedProductId(null);
  };

  const handleEditClick = (
    product: AdminProduct
  ) => {
    setSelectedProduct(product);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
  <PageContainer>
      <div className="mb-8">
        <h1 className="text-3xl font-bold">
          Product Management
        </h1>

        <p className="text-gray-500 mt-1">
          Manage all products
        </p>
      </div>

      <div className="mb-8">
        <ProductForm
          selectedProduct={selectedProduct}
          onClearSelectedProduct={() =>
            setSelectedProduct(null)
          }
        />
      </div>

      <div className="mb-4 max-w-md">
        <Input
          label="Search Product"
          placeholder="Search by product name"
          value={searchText}
          onChange={(e) =>
            setSearchText(e.target.value)
          }
        />
      </div>

      <div className="bg-white rounded-2xl shadow-sm border overflow-x-auto">
        <table className="w-full min-w-[800px] text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4">ID</th>
              <th className="p-4">Product</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductTableRow
                  key={product.id}
                  product={product}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteClick}
                />
              ))
            ) : (
              <tr>
                <td
                  colSpan={6}
                  className="text-center py-10 text-gray-500"
                >
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <ConfirmModal
        isOpen={deleteModalOpen}
        title="Delete Product"
        message="Are you sure you want to delete this product?"
        onCancel={() =>
          setDeleteModalOpen(false)
        }
        onConfirm={handleConfirmDelete}
      />
    </PageContainer>
  );
};

export default AdminProductsPage;