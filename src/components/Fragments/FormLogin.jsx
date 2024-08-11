/* eslint-disable no-unused-vars */
import { login } from "../../Services/auth.service";
import Button from "../Elements/Button";
import InputForm from "../Elements/Input/";
import { useEffect, useRef, useState } from "react";

const FormLogin = () => {
  const usernameRef = useRef(null); //ini namanya useref
  const [loginFailed, setLoginFailed] = useState("");

  useEffect(() => {
    usernameRef.current.focus();
  }, []);
  const handleLogin = (e) => {
    e.preventDefault();
    const data = {
      username: e.target.username.value,
      password: e.target.password.value,
    };
    login(data, (res, status) => {
      if (status) {
        localStorage.setItem("token", res);

        setLoginFailed("");
        window.location.href = "/products";
      } else {
        setLoginFailed(res);
      }
    });

    // login(JSON.stringify({ username, password }));
    // localStorage.setItem("email", e.target.email.value);
    // localStorage.setItem("password", e.target.password.value);

    // console.log("Password:", e.target.Password.value);
  };

  const IncorrectPass = () => {
    if (loginFailed) {
      return <p className="text-red-500 text-center mt-5">{loginFailed}</p>;
    } else {
      return <p className="hidden"></p>;
    }
  };
  return (
    <form onSubmit={handleLogin}>
      <InputForm
        title="username"
        name="username"
        type="text"
        placeholder="John doe"
        ref={usernameRef}
      />
      <InputForm
        title="password"
        name="password"
        type="password"
        placeholder="****"
      />
      <Button onClick={() => {}} type="submit" classname="bg-blue-600 w-full">
        Login
      </Button>
      <IncorrectPass />
    </form>
  );
};

export default FormLogin;
