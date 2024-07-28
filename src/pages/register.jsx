/* eslint-disable no-unused-vars */
import AuthLayouts from "../components/Layouts/AuthLayouts";
import FormRegister from "../components/Fragments/FormRegister";
import { Link } from "react-router-dom";

const RegisterPage = () => {
  return (
    <AuthLayouts title="Register" type="register">
      <FormRegister />
      {/* <p className="text-center text-sm mt-5">
        have an account?{" "}
        <Link className="text-blue-600 " to="/login">
          Log in here
        </Link>
      </p> */}
    </AuthLayouts>
  );
};
export default RegisterPage;
