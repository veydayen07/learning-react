/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
import { useEffect, useState } from "react";
import { useLogin } from "../../hooks/useLogin";
import Button from "../Elements/Button";
import { useSelector } from "react-redux";
import { useTotalPrice } from "../../Context/TestContext";
// import { useLocation } from "react-router-dom";
// import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { total } = useTotalPrice();
  console.log(total);

  // const { total } = useTotalPrice();
  //   const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("email");
    localStorage.removeItem("password");
    localStorage.removeItem("token");
    window.location.href = "/login";
  };
  const [totalCart, setTotalCart] = useState(0);
  //   const [username, setUsername] = useState("");
  const cart = useSelector((state) => state.cart.data); //useSelector digunakan untuk mengakses state pada store redux , dalam case ini state.cart adalah nama redux /slice nya,
  // lalu .data adalah nama properti (dalam case ini berbentuk object) di statenya atau initialState nya
  useEffect(() => {
    const sum = cart.reduce((acc, item) => {
      return acc + item.qty;
    }, 0);
    setTotalCart(sum);
  }, [cart]);
  const username = useLogin();
  // const location = useLocation();
  console.log(location.pathname);
  const isHidden =
    location.pathname === "/login" || location.pathname === "/register";
  return (
    <div
      className={`h-20 ${
        isHidden ? "hidden" : "block"
      } bg-blue-600 flex items-center text-white justify-end px-10`}
    >
      {username}
      <Button
        classname={`bg-red-600 ml-5 ${
          !localStorage.getItem("token") && "hidden"
        }`}
        type="button"
        onClick={() => logout()}
      >
        Log out
      </Button>
      <div
        className={`flex items-center ${
          localStorage.getItem("token") ? "" : "hidden"
        } bg-gray-800 p-2 rounded-md ml-5`}
      >
        item : {totalCart} | price : {total}
      </div>
    </div>
  );
};
export default Navbar;
