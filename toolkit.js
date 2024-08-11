/* eslint-disable no-unused-vars */
import { configureStore, createAction, createReducer } from "@reduxjs/toolkit";

const initialState = [];
const addToCart = createAction("ADD_TO_CART");
const cartReducer = createReducer(initialState, (builder) => {
  builder.addCase(addToCart, (state, action) => {
    state.push(action.payload);
  });
});
const caseLogin = createAction("LOGIN");
const loginReducer = createReducer(false, (builder) => {
  builder.addCase(caseLogin, (state, action) => {
    return !state;
  });
}); //false initialState atau state awal atau value awal
const store = configureStore({
  reducer: {
    cart: cartReducer,
    login: loginReducer,
  },
});
console.log("oncreate store : ", store.getState());
store.subscribe(() => {
  console.log("Store Change ", store.getState());
});
store.dispatch(addToCart({ id: 1, qty: 209 }));
store.dispatch(caseLogin());
// Login
