/* eslint-disable no-unused-vars */

import CardProduct from "../components/Fragments/CardProduct";
import { func, PropTypes } from "prop-types";
import Button from "./../components/Elements/Button/index";
import Counter from "../components/Fragments/Counter";
import { useEffect, useRef, useState } from "react";
import { getProduct } from "./../Services/product.service";
import { getUser } from "../Services/auth.service";
import { useLogin } from "../hooks/useLogin";
import TableCart from "./../components/Fragments/TableCart";
import Navbar from "./../components/Layouts/Navbar";

const ProductPages = () => {
  const [total, setTotal] = useState(0);
  const [productsss, setProductsss] = useState([]);
  // const [user, setUser] = useState("");

  // console.log(productsss);
  // useLogin();
  useEffect(() => {
    getProduct((data) => {
      setProductsss(data);
    });
  }, []);
  // const logout = () => {
  //   localStorage.removeItem("email");
  //   localStorage.removeItem("password");
  //   localStorage.removeItem("token");
  //   // window.location.reload();
  //   window.location.href = "/login";
  // };

  return (
    <>
      {/* <Navbar /> */}
      {/* <Navbar logout={() => logout()} /> */}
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
                <CardProduct.footer id={product.id} gen={product.category} />
              </CardProduct>
            );
          })}
        </div>
        <div className="w-1/4">
          <h1 className="text-3xl font-bold text-blue-600">Cart</h1>
          <TableCart productsss={productsss} />
        </div>
      </div>
      <div className="flex w-100 justify-center my-4">
        {/* <Counter></Counter> */}
      </div>
    </>
  );
};

export default ProductPages;
