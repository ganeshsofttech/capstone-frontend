import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import orderService from "./orderService";

export const placeOrder = createAsyncThunk("api/orders/place", async (data) => {
  return await orderService.placeOrder(data);
});

export const getMyOrders = createAsyncThunk("api/orders/myOrders", async () => {
  return await orderService.getMyOrders();
});

const orderSlice = createSlice({
  name: "orders",

  initialState: {
    orders: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getMyOrders.pending, (state) => {
        state.loading = true;
      })

      .addCase(getMyOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.orders = action.payload;
      })

      .addCase(placeOrder.fulfilled, (state, action) => {
        state.orders.push(action.payload);
      });
  },
});

export default orderSlice.reducer;
