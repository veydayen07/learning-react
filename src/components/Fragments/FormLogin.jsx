/* eslint-disable no-unused-vars */
import Button from "../Elements/Button";
import InputForm from "../Elements/Input/";
const FormLogin = () => {
  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem("email", e.target.email.value);
    localStorage.setItem("password", e.target.password.value);
    window.location.href = "/products";
    // console.log("Password:", e.target.Password.value);
  };
  return (
    <form onSubmit={handleLogin}>
      <InputForm
        title="email"
        name="email"
        type="email"
        placeholder="Example@mail.com"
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
