const ProductCardSkeleton = () => {
  return (
    <div className="bg-white rounded-2xl border overflow-hidden animate-pulse">
      <div className="w-full h-60 bg-gray-300"></div>

      <div className="p-4">
        <div className="h-5 bg-gray-300 rounded w-3/4 mb-4"></div>

        <div className="h-5 bg-gray-300 rounded w-1/2 mb-6"></div>

        <div className="h-10 bg-gray-300 rounded"></div>
      </div>
    </div>
  );
};

export default ProductCardSkeleton;