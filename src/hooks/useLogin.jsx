import { useEffect, useState } from "react";
import { getUser } from "../Services/auth.service";

const useLogin = () => {
  const [user, setUser] = useState("");
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setUser(getUser(token));
    } else {
      if (window.location.pathname == "/login") {
        return;
      }
      window.location.href = "/login";
    }
  }, []);
  return user;
};

export { useLogin };
// export default useLogin;
