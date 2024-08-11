import { legacy_createStore } from "redux";

// reduce   : untuk menentukan bagaimana state aplikasi berubah sebagai respons terhadap sebuah action
// Reducer menerima dua argumen:
// State saat ini (current state) - State aplikasi sebelum perubahan.
// Action - Objek yang mendeskripsikan perubahan yang diinginkan.
// Berdasarkan action tersebut, reducer mengembalikan state baru. Reducer tidak boleh mengubah state yang ada secara langsung, tetapi harus mengembalikan salinan baru dari state dengan perubahan yang diperlukan.

const cartReducer = (
  state = {
    cart: [{ id: 1, qty: 20 }],
  },
  action
) => {
  switch (action.type) {
    case "ADD_TO_CART":
      return {
        ...state, //kalau ada property lain atau key lain selain cart maka akan tetap dimasukkan
        cart: [...state.cart, action.payload], //mencoba mengubah cart seperti menambahkan, edit, atau juga hapus
      };
    default:
      return state;
  }
};

// store: tempat penyimpanan seluruh state
const store = legacy_createStore(cartReducer);
console.log("oncreate store : ", store.getState());

// subscribe : untuk melihat perubahannya
store.subscribe(() => {
  console.log("Store change ", store.getState());
});
// dispatch: menjalankan action
const action1 = { type: "ADD_TO_CART", payload: { id: 2, qty: 30 } };
store.dispatch(action1);
const action2 = { type: "ADD_TO_CART", payload: { id: 3, qty: 298432 } };
store.dispatch(action2);
console.log(legacy_createStore);
