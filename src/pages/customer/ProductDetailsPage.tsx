import toast from "react-hot-toast";

import Button from "../../components/common/Button";
import {
    useAppDispatch,
    useAppSelector,
} from "../../hooks/reduxHooks";

import { addToCart } from "../../features/cart/cartSlice";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import { FALLBACK_IMAGE } from "../../utils/imageUtils";

const ProductDetailsPage = () => {
    const dispatch = useAppDispatch();

    const product = {
        id: 1,
        name: "iPhone 15",
        price: 79999,
        category: "Mobiles",
        stock: 15,
        rating: 4.5,
        image:
            "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
        description:
            "iPhone 15 with powerful performance, excellent camera quality, and premium design.",
    };

    const wishlistItems = useAppSelector(
        (state) => state.wishlist.items
    );

    const isWishlisted = wishlistItems.some(
        (item) => item.id === product.id
    );

    const handleAddToCart = () => {
        dispatch(
            addToCart({
                id: product.id,
                title: product.name,
                price: product.price,
                image: product.image,
            })
        );

        toast.success("Product added to cart");
    };

    const handleWishlist = () => {
        dispatch(
            toggleWishlist({
                id: product.id,
                title: product.name,
                price: product.price,
                image: product.image,
            })
        );

        toast.success(
            isWishlisted
                ? "Removed from wishlist"
                : "Added to wishlist"
        );
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="bg-white rounded-2xl border shadow-sm p-6">
                <img
                    src={product.image}
                    alt={product.name}
                    onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-96 object-cover rounded-xl"
                />
            </div>

            <div className="bg-white rounded-2xl border shadow-sm p-6">
                <p className="text-sm text-blue-600 font-medium mb-2">
                    {product.category}
                </p>

                <h1 className="text-4xl font-bold mb-4">
                    {product.name}
                </h1>

                <p className="text-gray-600 mb-4">
                    {product.description}
                </p>

                <p className="text-yellow-500 font-semibold mb-4">
                    ⭐ {product.rating} / 5
                </p>

                <p className="text-3xl font-bold text-blue-600 mb-4">
                    ₹ {product.price}
                </p>

                <p className="text-green-600 font-medium mb-6">
                    In Stock: {product.stock}
                </p>

                <div className="space-y-3">
                    <Button
                        title="Add To Cart"
                        className="w-full"
                        onClick={handleAddToCart}
                    />

                    <Button
                        title={
                            isWishlisted
                                ? "Remove Wishlist"
                                : "Add Wishlist"
                        }
                        className={`w-full ${isWishlisted
                                ? "bg-red-600 hover:bg-red-700"
                                : "bg-pink-600 hover:bg-pink-700"
                            }`}
                        onClick={handleWishlist}
                    />
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;