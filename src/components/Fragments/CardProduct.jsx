/* eslint-disable no-unused-vars */

import { PropTypes } from "prop-types";
import Button from "./../Elements/Button/index";
import { Fragment } from "react";
import { Link } from "react-router-dom";
const CardProduct = ({ children }) => {
  return (
    <div className="w-full max-w-sm bg-gray-800 border border-gray-200 rounded-lg shadow mx-2 my-2 flex flex-col justify-between">
      {children}
    </div>
  );
};
const header = ({ image, price, detail }) => {
  return (
    <>
      <h1 className="flex text-lg justify-center text-white">Product</h1>
      <p className="flex justify-center items-center text-base text-white">
        {" "}
        {price.toLocaleString("en-US", {
          style: "currency",
          currency: "USD",
          minimumFractionDigits: 0,
        })}{" "}
      </p>
      <Link to={`/product/${detail}`}>
        <img
          src={image}
          alt="products"
          className="p-8 rounded-t-lg w-full min-h-96 max-h-96 object-cover"
        />
      </Link>
    </>
  );
};
const body = ({ name, children }) => {
  return (
    <div className="px-8 pb-5 h-full">
      <h5 className="text-xl font-semibold tracking-tight text-white ">
        {name}
      </h5>
      <p className="text-base text-white">{children}</p>
    </div>
  );
};
const footer = ({ gen = "generasi ke ...", handleClick }) => {
  return (
    <div className="flex items-center justify-between px-5 pb-5">
      <span className="text-xl font-bold text-white">{gen}</span>
      <Button classname="bg-blue-600 " type="button" onClick={handleClick}>
        Add to cart
      </Button>
    </div>
  );
};
CardProduct.propTypes = {
  children: PropTypes.node.isRequired,
};
CardProduct.body = body;
CardProduct.header = header;
CardProduct.footer = footer;
export default CardProduct;
