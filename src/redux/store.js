/* eslint-disable no-unused-vars */
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";

const store = configureStore({
  reducer: { cart: cartReducer }, // ini menggabungkan beberapa reducer menjadi satu
});
console.log("oncreate store ", store.getState());
store.subscribe(() => {
  console.log(`store change :`, store.getState());
});
// sampai di menit 8
export default store;
