import ProductCard from "../../components/product/ProductCard";

const HomePage = () => {
  const products = [
    {
      id: 1,
      title: "iPhone 15",
      price: 79999,
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    },
    {
      id: 2,
      title: "MacBook Pro",
      price: 149999,
      image:
        "https://images.unsplash.com/photo-1517336714739-489689fd1ca8",
    },
    {
      id: 3,
      title: "Headphones",
      price: 4999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
    },
  ];

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-bold mb-3">
          Welcome to E-Shop
        </h1>

        <p className="text-gray-600">
          Real-time E-Commerce Microservices Platform
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
};

export default HomePage;