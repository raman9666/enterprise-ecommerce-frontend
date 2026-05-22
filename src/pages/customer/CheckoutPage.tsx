import toast from "react-hot-toast";

import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import { placeOrder } from "../../features/orders/orderSlice";

import {
    useAppDispatch,
    useAppSelector,
} from "../../hooks/reduxHooks";

import { clearCart } from "../../features/cart/cartSlice";

import useAppNavigation from "../../hooks/useAppNavigation";

const CheckoutPage = () => {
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

    const handlePlaceOrder = () => {
        dispatch(
            placeOrder({
                items,
                amount: totalAmount,
            })
        );

        toast.success("Order placed successfully");

        dispatch(clearCart());

        navigation.goToOrders();
    };

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6">
                Checkout
            </h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                <div className="lg:col-span-2 bg-white rounded-2xl border shadow-sm p-6">

                    <h2 className="text-xl font-bold mb-4">
                        Shipping Address
                    </h2>

                    <div className="space-y-4">

                        <Input
                            label="Full Name"
                            placeholder="Enter full name"
                        />

                        <Input
                            label="Phone Number"
                            placeholder="Enter phone number"
                        />

                        <Input
                            label="Address"
                            placeholder="Enter address"
                        />

                        <Input
                            label="City"
                            placeholder="Enter city"
                        />

                        <Input
                            label="Pincode"
                            placeholder="Enter pincode"
                        />

                    </div>

                </div>

                <div className="bg-white rounded-2xl border shadow-sm p-6 h-fit w-full">

                    <h2 className="text-xl font-bold mb-4">
                        Order Summary
                    </h2>

                    {items.map((item) => (
                        <div
                            key={item.id}
                            className="flex flex-col sm:flex-row sm:justify-between border-b py-3 gap-2"
                        >
                            <span>
                                {item.title} × {item.quantity}
                            </span>

                            <span>
                                ₹ {item.price * item.quantity}
                            </span>
                        </div>
                    ))}

                    <div className="flex justify-between mt-4 text-xl font-bold">

                        <span>Total</span>

                        <span className="text-blue-600">
                            ₹ {totalAmount}
                        </span>

                    </div>

                    <Button
                        title="Place Order"
                        className="w-full mt-6"
                        onClick={handlePlaceOrder}
                    />

                </div>

            </div>
        </div>
    );
};

export default CheckoutPage;