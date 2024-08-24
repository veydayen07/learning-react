import { useEffect, useState } from "react";
import { getUser } from "../Services/auth.service";

const useLogin = () => {
  const [user, setUser] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setUser(getUser(token));
    }
  }, []);
  return user;
};
const useAuthenticate = () => {
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
    }
  }, []);
};
export { useLogin, useAuthenticate };
// export default useLogin;
