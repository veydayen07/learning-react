/* eslint-disable no-unused-vars */
import React from "react";
import ReactDOM from "react-dom/client";
// import App from './App.jsx'
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LoginPage from "./pages/login";
import RegisterPage from "./pages/register";
import ProductPages from "./pages/product";
import AppTest from "./pages/test1";
import Test2 from "./pages/test2";
import ProfilePages from "./pages/profile";
import DetailProductPage from "./pages/detailProduct";
import ErrorPage from "./pages/404";
import { Provider } from "react-redux";
import store from "./redux/store";
import Navbar from "./components/Layouts/Navbar";
import ToggleButton from "./components/Elements/Button/toggle";
import { configureStore } from "@reduxjs/toolkit";
import TotalPriceProvider from "./Context/TestContext";
import FormLogin from "./components/Fragments/FormLogin";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <h1 className="flex justify-center min-h-screen items-center text-4xl">
        Hello World
      </h1>
    ),
    errorElement: (
      <>
        <ErrorPage />
      </>
    ),
  },
  {
    path: "/hello",
    element: <AppTest />,
  },
  {
    path: "/test2",
    element: <Test2 />,
  },
  {
    path: "/login",
    element: (
      <>
        <LoginPage />
      </>
    ),
  },
  {
    path: "/register",
    element: (
      <>
        <RegisterPage />
      </>
    ),
  },
  {
    path: "/products",
    element: <ProductPages></ProductPages>,
  },
  {
    path: "/profile",
    element: <ProfilePages />,
  },
  {
    path: "/product/:id",
    element: <DetailProductPage />,
  },
  {
    path: "/testt67",
    element: <ToggleButton />,
  },
  {
    path: "/formlogin",
    element: <FormLogin />,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <TotalPriceProvider>
        <Navbar />
        <RouterProvider router={router}></RouterProvider>
      </TotalPriceProvider>
    </Provider>
  </React.StrictMode>
);
