import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import authService from "./authService";

export const register = createAsyncThunk("auth/register", async (data) => {
  return await authService.register(data);
});

export const login = createAsyncThunk("auth/login", async (data) => {
  return await authService.login(data);
});

const authSlice = createSlice({
  name: "auth",

  initialState: {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("role"),
    user: null,
  },

  reducers: {
    logout: (state) => {
      localStorage.clear();

      state.token = null;
      state.role = null;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(login.fulfilled, (state, action) => {
      state.token = action.payload.token;

      state.role = action.payload.role;
    });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
