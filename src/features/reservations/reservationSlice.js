import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import reservationService from "./reservationService";

export const createReservation = createAsyncThunk(
  "api/reservation/create",
  async (data, thunkAPI) => {
    try {
      const response = await reservationService.createReservation(data);
      return response;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data || "Something went wrong",
      );
    }
  },
);

export const getMyReservations = createAsyncThunk(
  "api/reservation/getMy",
  async () => {
    return await reservationService.getMyReservations();
  },
);

const initialState = {
  reservations: [],
  loading: false,
  error: null,
  success: null,
};

const reservationSlice = createSlice({
  name: "reservation",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get Reservations
      .addCase(getMyReservations.pending, (state) => {
        state.loading = true;
      })
      .addCase(getMyReservations.fulfilled, (state, action) => {
        state.loading = false;
        state.reservations = action.payload;
      })
      .addCase(getMyReservations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create Reservation
      .addCase(createReservation.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createReservation.fulfilled, (state, action) => {
        state.loading = false;

        // Add reservation to list if returned by backend
        if (action.payload.reservation) {
          state.reservations.push(action.payload.reservation);
        }

        state.success = action.payload.message;
      })
      .addCase(createReservation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default reservationSlice.reducer;
