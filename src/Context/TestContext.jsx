/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import { useReducer, useEffect, useContext, createContext } from "react";
// const initialState = { data: JSON.parse(localStorage.getItem("cart")) || [] };
// // const reducer = ()=>
// const addToCart = (state, action)=> {

// }
// const AppContext = createContext();
// const ContextProvider = ({ children }) => {
//   const [state, dispatch] = useReducer((), initialState);
// };
// export { AppContext };
// export default ContextProvider;
const TotalPriceContext = createContext(null);
const TotalPriceDisptachContext = createContext(null);

const totalPriceReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE": {
      return {
        total: action.payload.total,
      };
    }
    default: {
      throw Error("unknown action: ", action.type);
    }
  }
};

const initialStateTotal = {
  total: parseFloat(localStorage.getItem("totalPrice")) || 0,
};
function TotalPriceProvider({ children }) {
  const [totalPrice, dispatch] = useReducer(
    totalPriceReducer,
    initialStateTotal //initial state akan masuk ke state atau totalPrice
  );
  return (
    <TotalPriceContext.Provider value={totalPrice}>
      <TotalPriceDisptachContext.Provider value={dispatch}>
        {children}
      </TotalPriceDisptachContext.Provider>
    </TotalPriceContext.Provider>
  );
}
// customHooks
function useTotalPrice() {
  return useContext(TotalPriceContext);
}
function useTotalPriceDispatch() {
  return useContext(TotalPriceDisptachContext);
}
export { useTotalPrice, useTotalPriceDispatch };
export default TotalPriceProvider;
