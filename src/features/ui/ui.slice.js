import { createSlice } from "@reduxjs/toolkit";

const initialState = { status: "idle" };

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {},
});

export default uiSlice.reducer;
