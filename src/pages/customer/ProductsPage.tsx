import { useState } from "react";

import ProductCard from "../../components/product/ProductCard";
import ProductCardSkeleton from "../../components/common/ProductCardSkeleton";
import useDebounce from "../../hooks/useDebounce";
import EmptyState from "../../components/common/EmptyState";
import PageContainer from "../../components/common/PageContainer";

const ProductsPage = () => {
  const [loading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("DEFAULT");
  const [currentPage, setCurrentPage] = useState(1);
  const debouncedSearchText = useDebounce(searchText, 500);

  const itemsPerPage = 2;

  const products = [
    {
      id: 1,
      title: "iPhone 15",
      category: "Mobiles",
      price: 79999,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      id: 2,
      title: "MacBook Pro",
      category: "Laptops",
      price: 149999,
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    },
    {
      id: 3,
      title: "Headphones",
      category: "Accessories",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
    {
      id: 4,
      title: "Smart Watch",
      category: "Accessories",
      price: 9999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
    },
  ];

  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(debouncedSearchText.toLowerCase())
    )
    .filter((product) =>
      category === "ALL" ? true : product.category === category
    )
    .sort((a, b) => {
      if (sortBy === "LOW_TO_HIGH") return a.price - b.price;
      if (sortBy === "HIGH_TO_LOW") return b.price - a.price;
      return 0;
    });

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  return (
    <PageContainer>
      <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Products</h1>

          <p className="text-gray-600">
            Browse all available products
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <input
            type="text"
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search products"
            className="border rounded-lg px-4 py-2 bg-white w-full sm:w-auto"
          />

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setCurrentPage(1);
            }}
            className="border rounded-lg px-4 py-2 bg-white w-full sm:w-auto"
          >
            <option value="ALL">All Categories</option>
            <option value="Mobiles">Mobiles</option>
            <option value="Laptops">Laptops</option>
            <option value="Accessories">Accessories</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg px-4 py-2 bg-white w-full sm:w-auto"
          >
            <option value="DEFAULT">Default Sort</option>
            <option value="LOW_TO_HIGH">Price: Low to High</option>
            <option value="HIGH_TO_LOW">Price: High to Low</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      ) : filteredProducts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                title={product.title}
                price={product.price}
                image={product.image}
              />
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-8">
            {Array.from({ length: totalPages }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-4 py-2 rounded-lg border ${currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-white"
                  }`}
              >
                {index + 1}
              </button>
            ))}
          </div>
        </>
      ) : (
        <EmptyState
          title="No Products Found"
          description="Try changing search or filters"
        />
      )}
    </PageContainer>
  );
};

export default ProductsPage;