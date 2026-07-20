import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import menuReducer from "../features/menu/menuSlice";
import orderReducer from "../features/orders/orderSlice";
import reservationReducer from "../features/reservations/reservationSlice";
import feedbackReducer from "../features/feedback/feedbackSlice";
import cartReducer from "../features/cart/cartSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    menu: menuReducer,
    orders: orderReducer,
    reservations: reservationReducer,
    feedback: feedbackReducer,
    cart: cartReducer,
  },
});
