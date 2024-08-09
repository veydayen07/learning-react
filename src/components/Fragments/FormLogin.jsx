/* eslint-disable no-unused-vars */
import login from "../../Services/auth.service";
import Button from "../Elements/Button";
import InputForm from "../Elements/Input/";
import { useEffect, useRef, useState } from "react";

const FormLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const usernameRef = useRef(null); //ini namanya useref
  useEffect(() => {
    usernameRef.current.focus();
  }, []);
  const handleLogin = (e) => {
    e.preventDefault();
    setUsername(e.target.username.value);
    setPassword(e.target.password.value);
    login({ username, password });
    // localStorage.setItem("email", e.target.email.value);
    // localStorage.setItem("password", e.target.password.value);

    // console.log("Password:", e.target.Password.value);
  };
  return (
    <form onSubmit={handleLogin}>
      <InputForm
        title="username"
        name="username"
        type="text"
        placeholder="Example@mail.com"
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
    </form>
  );
};
export default FormLogin;
