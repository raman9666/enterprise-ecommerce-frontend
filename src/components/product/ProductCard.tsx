import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import Button from "../common/Button";
import { useAppDispatch, useAppSelector } from "../../hooks/reduxHooks";
import { addToCart } from "../../features/cart/cartSlice";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import { FALLBACK_IMAGE } from "../../utils/imageUtils";


type ProductCardProps = {
    id: number;
    title: string;
    price: number;
    image: string;
};

const ProductCard = ({
    id,
    title,
    price,
    image,
}: ProductCardProps) => {
    const dispatch = useAppDispatch();

    const wishlistItems = useAppSelector(
        (state) => state.wishlist.items
    );

    const isWishlisted = wishlistItems.some(
        (item) => item.id === id
    );

    const handleAddToCart = () => {
        dispatch(
            addToCart({
                id,
                title,
                price,
                image,
            })
        );

        toast.success("Product added to cart");
    };

    const handleWishlist = () => {
        dispatch(
            toggleWishlist({
                id,
                title,
                price,
                image,
            })
        );

        if (isWishlisted) {
            toast.success("Removed from wishlist");
        } else {
            toast.success("Added to wishlist");
        }
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border hover:shadow-md transition">
            <Link to={`/products/${id}`}>
                <img
                    src={image}
                    alt={title}
                    onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                    className="w-full h-60 object-cover"
                />
            </Link>

            <div className="p-4">
                <Link to={`/products/${id}`}>
                    <h2 className="text-lg font-semibold mb-2 hover:text-blue-600">
                        {title}
                    </h2>
                </Link>

                <p className="text-blue-600 font-bold text-xl mb-4">
                    ₹ {price}
                </p>

                <div className="space-y-3">
                    <Button
                        title="Add To Cart"
                        className="w-full"
                        onClick={handleAddToCart}
                    />

                    <Button
                        title={isWishlisted ? "Remove Wishlist" : "Add Wishlist"}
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

export default ProductCard;