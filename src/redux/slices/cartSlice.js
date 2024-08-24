/* eslint-disable no-unused-vars */
// Simulasi localStorage di Node.js
// const localStorage = {
//   getItem: (key) => {
//     // Implementasikan logika pengambilan data (misalnya dari file JSON)
//     return null; // Mengembalikan null untuk tujuan ini
//   },
//   setItem: (key, value) => {
//     // Implementasikan logika penyimpanan data (misalnya ke file JSON)
//     console.log(`Set ${key}: ${value}`);
//   },
// };

import { createSlice } from "@reduxjs/toolkit";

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
        state.data.push(action.payload); //action.payload bisa dianalogikan seperti parameter yang menerima sebuah argumen
      } //lalu state.data adalah value saat ini(current Value)
      // localStorage.setItem("cart", JSON.stringify(state.data));
    },
  },
});

console.log(cartSlice);
export const { addToCart } = cartSlice.actions;
export default cartSlice.reducer;
