import { createSlice } from "@reduxjs/toolkit";

type OrderItem = {
    id: number;
    title: string;
    price: number;
    quantity: number;
};

type Order = {
    id: string;
    date: string;
    amount: number;
    status: "PLACED" | "DELIVERED" | "CANCELLED";
    items: OrderItem[];
};

type OrderState = {
    orders: Order[];
};

const initialState: OrderState = {
    orders: [],
};

const orderSlice = createSlice({
    name: "orders",
    initialState,
    reducers: {
        placeOrder: (state, action) => {
            state.orders.unshift({
                id: `ORD-${Date.now()}`,
                date: new Date().toLocaleDateString(),
                amount: action.payload.amount,
                status: "PLACED",
                items: action.payload.items,
            });
        },
    },
});

export const { placeOrder } = orderSlice.actions;

export default orderSlice.reducer;