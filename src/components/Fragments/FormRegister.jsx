/* eslint-disable no-unused-vars */
import Button from "../Elements/Button";
import InputForm from "../Elements/Input/";
const FormRegister = () => {
  return (
    <form action="">
      <InputForm
        title="fullname"
        name="Fullname"
        type="text"
        placeholder="Enter your fullname"
      />
      <InputForm
        title="email"
        name="Email"
        type="email"
        placeholder="example@mail.com"
      />
      <InputForm
        title="password"
        name="Password"
        type="password"
        placeholder="****"
      />
      <InputForm
        title="confirmPassword"
        name="Confirm Password"
        type="password"
        placeholder="confirm your password"
      />
      <Button classname="bg-blue-600 w-full" type="submit">
        Submit
      </Button>
    </form>
  );
};
export default FormRegister;
