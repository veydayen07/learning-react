import { configureStore, createSlice } from "@reduxjs/toolkit";

// Slice untuk cart
const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addToCart: (state, action) => {
      state.push(action.payload);
    },
  },
});

// Slice untuk login
const loginSlice = createSlice({
  name: "login",
  initialState: false,
  reducers: {
    toggleLogin: (state) => {
      return !state;
    },
  },
});

// Konfigurasi store
// const store = configureStore({
//   reducer: {
//     cart: cartSlice.reducer,
//     login: loginSlice.reducer,
//   },
// });
const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    login: loginSlice.reducer,
  },
});

// Ekspor action creators
// export const { addToCart } = cartSlice.actions;
// export const { toggleLogin } = loginSlice.actions;
const addToCart = cartSlice.actions.addToCart;
const toggleLogin = loginSlice.actions.toggleLogin;
// export default store;

// Testing
console.log("oncreate store : ", store.getState());
store.subscribe(() => {
  console.log("Store Change ", store.getState());
});

// Dispatch actions
store.dispatch(addToCart({ id: 1, qty: 209 }));
store.dispatch(toggleLogin());
