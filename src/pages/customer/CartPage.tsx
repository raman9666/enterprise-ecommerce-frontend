import Button from "../../components/common/Button";

import {
  useAppDispatch,
  useAppSelector,
} from "../../hooks/reduxHooks";

import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../../features/cart/cartSlice";

import useAppNavigation from "../../hooks/useAppNavigation";
import EmptyState from "../../components/common/EmptyState";
import PageContainer from "../../components/common/PageContainer";

const CartPage = () => {
  const dispatch = useAppDispatch();
  const navigation = useAppNavigation();

  const { items } = useAppSelector(
    (state) => state.cart
  );

  const totalAmount = items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-6">
        My Cart
      </h1>

      <div className="bg-white rounded-2xl shadow-sm border p-6">

        {items.length > 0 ? (
          <>
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b py-4 gap-4"
              >

                <div className="flex items-center gap-4">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />

                  <div>
                    <h2 className="font-semibold">
                      {item.title}
                    </h2>

                    <p className="text-blue-600 font-bold">
                      ₹ {item.price}
                    </p>

                    <div className="flex items-center gap-3 mt-2">

                      <button
                        onClick={() =>
                          dispatch(
                            decreaseQuantity(item.id)
                          )
                        }
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        -
                      </button>

                      <span>
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          dispatch(
                            increaseQuantity(item.id)
                          )
                        }
                        className="bg-gray-200 px-3 py-1 rounded"
                      >
                        +
                      </button>

                    </div>
                  </div>

                </div>

                <div className="text-left sm:text-right">

                  <p className="font-bold text-lg">
                    ₹{" "}
                    {item.price * item.quantity}
                  </p>

                  <button
                    onClick={() =>
                      dispatch(
                        removeFromCart(item.id)
                      )
                    }
                    className="text-red-600 text-sm mt-2"
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mt-6 gap-3">

              <h2 className="text-xl font-bold">
                Total
              </h2>

              <p className="text-2xl font-bold text-blue-600">
                ₹ {totalAmount}
              </p>

            </div>

            <div className="mt-6 text-right">
              <Button
                title="Proceed To Checkout"
                onClick={navigation.goToCheckout}
              />
            </div>
          </>
        ) : (
          <EmptyState
            title="Cart Is Empty"
            description="Add products to your cart"
          />
        )}

      </div>
    </PageContainer>
  );
};

export default CartPage;