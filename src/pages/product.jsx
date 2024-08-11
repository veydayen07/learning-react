/* eslint-disable no-unused-vars */

import CardProduct from "../components/Fragments/CardProduct";
import { func, PropTypes } from "prop-types";
import Button from "./../components/Elements/Button/index";
import Counter from "../components/Fragments/Counter";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "./../Services/product.service";
import { getUser } from "../Services/auth.service";
import { useLogin } from "../hooks/useLogin";

const ProductPages = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [productsss, setProductsss] = useState([]);
  // const [user, setUser] = useState("");
  const totalRef = useRef(null);
  // console.log(productsss);
  const user = useLogin();
  useEffect(() => {
    getProduct((data) => {
      setProductsss(data);
    });
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []); //utk componentDidMount, jadi []
  useEffect(() => {
    // console.log(cart.length);
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
      totalRef.current.style.display = "table-row";
    } else {
      totalRef.current.style.display = "none";
    }
    setTotal(
      cart.reduce((acc, currVal) => {
        return acc + currVal.price * currVal.qty;
      }, 0)
    );
  }, [cart]); //perubahan yang ingin dipantau adalah cart (untuk componentDidUpdate), jadi ketika ada perubahan pada [cart] maka jalankan program tersebut
  // // console.log(total.toString());
  // console.log(cart);
  const handleAddToCart = (product) => {
    const newCart = {
      id: product.id,
      name: product.title,
      price: product.price,
      qty: 1,
    };
    // console.table(newCart);
    // setCart([...cart, newCart]);
    // // console.log(cart.find());
    const existProduct = cart.find((oshi) => oshi.id === newCart.id);
    if (existProduct) {
      setCart(
        cart.map((item) => {
          return item.id === newCart.id ? { ...item, qty: item.qty + 1 } : item;
        })
      );
    } else {
      setCart([...cart, newCart]);
    }
  };
  const logout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    // window.location.reload();
    window.location.href = "/login";
  };

  function Member() {
    const member = productsss.map((product) => {
      return (
        <CardProduct key={product.id}>
          <CardProduct.header price={product.pricePC} image={product.image} />
          <CardProduct.body name={product.name}>
            {product.description}
          </CardProduct.body>
          <CardProduct.footer gen={product.gen} />
        </CardProduct>
      );
    });
    return member;
  }
  return (
    <>
      <div className="h-20 bg-blue-600 flex items-center text-white justify-end px-10">
        {user}
        <Button classname="bg-red-600 ml-5" type="button" onClick={logout}>
          Log out
        </Button>
      </div>
      <div className="justify-center py-5 flex flex-wrap">
        <div className="w-3/4 flex flex-wrap">
          {" "}
          {/* <Member /> */}
          {productsss.map((product) => {
            return (
              <CardProduct key={product.id}>
                <CardProduct.header
                  detail={product.id}
                  price={product.price}
                  image={product.image}
                />
                <CardProduct.body name={product.title.substring(0, 20)}>
                  {product.description.substring(0, 50)}...
                </CardProduct.body>
                <CardProduct.footer
                  handleClick={() => handleAddToCart(product)}
                  gen={product.category}
                />
              </CardProduct>
            );
          })}
        </div>
        <div className="w-1/4">
          <h1 className="text-3xl font-bold text-blue-600">Cart</h1>
          <table className="">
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
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>
                      {item.price.toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                      })}
                    </td>
                    <td>{item.qty}</td>
                    <td>
                      {(item.qty * item.price).toLocaleString("en-US", {
                        style: "currency",
                        currency: "USD",
                        minimumFractionDigits: 0,
                      })}
                    </td>
                  </tr>
                );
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
        </div>
      </div>
      <div className="flex w-100 justify-center my-4">
        {/* <Counter></Counter> */}
      </div>
    </>
  );
};

export default ProductPages;
