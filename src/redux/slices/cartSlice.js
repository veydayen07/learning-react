/* eslint-disable no-unused-vars */
import { createSlice } from "@reduxjs/toolkit";
// import { data } from "autoprefixer";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    data: JSON.parse(localStorage.getItem("cart")) || [],
  },
  reducers: {
    addToCart: (state, action) => {
      const existData = state.data.find(
        (item) => item.id === action.payload.id
      );
      if (existData) {
        console.log("existData : ", existData);
        existData.qty = existData.qty + 1;
      } else {
        state.data.push(action.payload);
      }
      // localStorage.setItem("cart", JSON.stringify(state.data));
    },
  },
});
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
