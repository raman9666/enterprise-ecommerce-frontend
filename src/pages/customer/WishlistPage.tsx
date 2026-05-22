import ProductCard from "../../components/product/ProductCard";
import { useAppSelector } from "../../hooks/reduxHooks";
import EmptyState from "../../components/common/EmptyState";
import PageContainer from "../../components/common/PageContainer";

const WishlistPage = () => {
    const { items } = useAppSelector(
        (state) => state.wishlist
    );

    return (
  <PageContainer>
            <h1 className="text-3xl font-bold mb-6">
                My Wishlist
            </h1>

            {items.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {items.map((item) => (
                        <ProductCard
                            key={item.id}
                            id={item.id}
                            title={item.title}
                            price={item.price}
                            image={item.image}
                        />
                    ))}
                </div>
            ) : (

                <EmptyState
                    title="Wishlist Is Empty"
                    description="Save your favorite products here"
                />

            )}
        </PageContainer>
    );
};

export default WishlistPage;