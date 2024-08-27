/* eslint-disable no-unused-vars */
import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import {
  useTotalPrice,
  useTotalPriceDispatch,
} from "../../Context/TestContext";

/* eslint-disable react/prop-types */
const TableCart = ({ productsss }) => {
  const cart = useSelector((state) => state.cart.data);
  // const [totalPrice, setTotalPrice] = useState(0);
  const dispatch = useTotalPriceDispatch();
  const { total } = useTotalPrice();
  console.log(total);
  useEffect(() => {
    if (productsss.length > 0 && cart.length > 0) {
      const sum = cart.reduce((acc, currVal) => {
        const prod = productsss.find((item) => item.id === currVal.id);
        if (prod) {
          return acc + prod.price * currVal.qty;
        } else {
          return acc;
        }
      }, 0);
      // setTotalPrice(sum);
      dispatch({
        type: "UPDATE",
        payload: { total: sum },
      });
      // console.log(typeof sum.toString());
      localStorage.setItem("totalPrice", sum.toString());
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, dispatch, productsss]);
  const totalRef = useRef(null);
  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
      totalRef.current.style.display = "table-row";
    } else {
      totalRef.current.style.display = "none";
    }
    // console.log(cart.length);
  }, [cart]); //perubahan yang ingin dipantau adalah cart (untuk componentDidUpdate), jadi ketika ada perubahan pada [cart] maka jalankan program tersebut

  return (
    <table className="text-left table-auto border-separate border-spacing-x-0">
      <thead>
        <tr>
          <th>Nama product</th>
          <th>Harga</th>
          <th>Qty</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {cart.map((item) => {
          const producttt = productsss.find((prod) => prod.id === item.id);
          if (producttt) {
            return (
              <tr key={producttt.id}>
                <td>{producttt.title}</td>
                <td>
                  {" "}
                  {producttt.price.toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                  })}
                </td>
                <td>{item.qty}</td>
                <td>
                  {(item.qty * producttt.price).toLocaleString("en-US", {
                    style: "currency",
                    currency: "USD",
                    minimumFractionDigits: 0,
                  })}
                </td>
              </tr>
            );
          }
        })}
        <tr ref={totalRef}>
          <td className="font-bold" colSpan={2}>
            Total
          </td>
          <td className="font-bold" colSpan={2}>
            {total.toLocaleString("en-US", {
              style: "currency",
              currency: "USD",
            })}
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default TableCart;
