import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import menuService from "./menuService";

export const getMenus = createAsyncThunk("api/menu/getMenus", async () => {
  return await menuService.getMenus();
});

export const createMenu = createAsyncThunk("api/menu/createMenu", async (data) => {
  return await menuService.createMenu(data);
});

const menuSlice = createSlice({
  name: "menu",

  initialState: {
    menus: [],
    loading: false,
  },

  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(getMenus.pending, (state) => {
        state.loading = true;
      })

      .addCase(getMenus.fulfilled, (state, action) => {
        state.loading = false;
        state.menus = action.payload;
      })

      .addCase(createMenu.fulfilled, (state, action) => {
        state.menus.push(action.payload);
      });
  },
});

export default menuSlice.reducer;
