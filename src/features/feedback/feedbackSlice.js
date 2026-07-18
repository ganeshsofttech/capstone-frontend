import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import feedbackService from "./feedbackService";

export const getFeedback = createAsyncThunk("api/feedback/my-feedback", async () => {
  return await feedbackService.getFeedback();
});

export const createFeedback = createAsyncThunk(
  "feedback/create",
  async (data) => {
    return await feedbackService.createFeedback(data);
  },
);
export const deleteFeedback = createAsyncThunk(
  "feedback/delete",
  async (data) => {
    return await feedbackService.deleteFeedback(data);
  },
);
export const updateFeedback = createAsyncThunk(
  "feedback/update",
  async (data) => {
    return await feedbackService.updateFeedback(data);
  },
);

const feedbackSlice = createSlice({
  name: "feedback",

  initialState: {
    feedbacks: [],
  },

  reducers: {},

  extraReducers: (builder) => {
    builder

      .addCase(getFeedback.fulfilled, (state, action) => {
        state.feedbacks = action.payload;
      })

      .addCase(createFeedback.fulfilled, (state, action) => {
        state.feedbacks.push(action.payload);
      });
  },
});

export default feedbackSlice.reducer;
