import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import reservationService from "./reservationService";

export const createReservation = createAsyncThunk(
  "api/reservation/create",
  async (data) => {
    return await reservationService.createReservation(data);
  },
);

export const getMyReservations = createAsyncThunk(
  "api/reservation/getMy",
  async () => {
    return await reservationService.getMyReservations();
  },
);

const reservationSlice = createSlice({
  name: "reservation",

  initialState: {
    reservations: [],
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getMyReservations.fulfilled, (state, action) => {
        state.reservations = action.payload;
      })

      .addCase(createReservation.fulfilled, (state, action) => {
        state.reservations.push(action.payload);
      });
  },
});

export default reservationSlice.reducer;
