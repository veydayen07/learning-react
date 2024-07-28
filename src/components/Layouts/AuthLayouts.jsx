/* eslint-disable no-unused-vars */
import FormLogin from "../Fragments/FormLogin";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const AuthLayouts = (props) => {
  const { children, title, type } = props;
  return (
    <div className="flex justify-center min-h-screen items-center ">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold mb-2 text-blue-600">{title}</h1>
        <p className="font-medium text-slate-500 mb-8">
          Welcome, please enter your details name and password
        </p>
        {children}
        {/* <p className="text-center text-sm mt-5">
          {type === "login"
            ? "Don't have an account? "
            : "Already have an account? "}
          {type === "register" && (
            <Link className="text-blue-600 " to="/login">
              Log in here
            </Link>
          )}
          {type === "login" && (
            <Link className="text-blue-600 " to="/register">
              register
            </Link>
          )}

          {}
        </p>  */}
        <Navigation type={type} />
      </div>
    </div>
  );
};
AuthLayouts.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  type: PropTypes.node.isRequired,
};
// eslint-disable-next-line react/prop-types
const Navigation = ({ type }) => {
  if (type === "register") {
    return (
      <p className="text-center text-sm mt-5">
        have an account?{" "}
        <Link className="text-blue-600 " to="/login">
          Log in here
        </Link>
      </p>
    );
  } else {
    return (
      <p className="text-center text-sm mt-5">
        Don&apos;t have an account?{" "}
        <Link className="text-blue-600 " to="/register">
          Register
        </Link>
      </p>
    );
  }
};
export default AuthLayouts;
