/* eslint-disable no-unused-vars */
import AuthLayouts from "../components/Layouts/AuthLayouts";
import FormLogin from "../components/Fragments/FormLogin";
import { Link } from "react-router-dom";
import { useEffect, useRef } from "react";
import ToggleButton from "./../components/Elements/Button/toggle";
function Timer() {
  const timerId = useRef(null);
  const count = useRef(0);

  useEffect(() => {
    timerId.current = setInterval(() => {
      count.current += 1;
      console.log(count.current);
    }, 1000);

    // Membersihkan interval saat komponen tidak lagi di-render
    return () => {
      clearInterval(timerId.current);
    };
  }, []);

  return <div>Timer is running. Open the console to see the count.</div>;
}

const LoginPage = () => {
  return (
    <>
      <AuthLayouts title="Login" type="login">
        <ToggleButton />
        <FormLogin />
        {/* <p className="text-center text-sm mt-5">
        Don&apos;t have an account?{" "}
        <Link className="text-blue-600 " to="/register">
          Register
        </Link>
      </p> */}
      </AuthLayouts>
      {/* <Timer /> */}
    </>
  );
};
export default LoginPage;
