/* eslint-disable no-unused-vars */
import axios from "axios";

const getProduct = (callback) => {
  // axios
  //   .get("https://fakestoreapi.com/products")
  //   .then((response) => {
  //     return response;
  //   })
  //   .catch((error) => {
  //     console.log(error);
  //     throw Error;
  //   });
  // try {
  //   const response = await axios.get("https://fakestoreapi.com/products").data;
  //   return response;
  // } catch (error) {
  //   console.log(error);
  //   throw Error("Error fetching ");
  // }
  // return axios
  //   .get("https://fakestoreapi.com/products")
  //   .then((response) => {
  //     return response.data; // Mengembalikan data produk
  //   })
  //   .catch((error) => {
  //     console.log(error);
  //     throw new Error("Error fetching products");
  //   });
  axios
    .get("https://fakestoreapi.com/products")
    .then((response) => {
      callback(response.data);
    })
    .catch((error) => {
      console.log(error);
      throw new Error("Error fetching products");
    });
};
const getDetailProduct = (id, callback) => {
  axios
    .get(`https://fakestoreapi.com/products/${id}`)
    .then((response) => {
      callback(response.data);
      console.log(response.data);
    })
    .catch((error) => {
      console.log(error);
      throw new Error("Error get detail product");
    });
};
export { getProduct, getDetailProduct };
