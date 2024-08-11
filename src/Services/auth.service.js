import axios from "axios";
// eslint-disable-next-line no-unused-vars
import { jwtDecode } from "jwt-decode";
export const login = (data, callback) => {
  axios
    .post("https://fakestoreapi.com/auth/login", data)
    .then((response) => {
      callback(response.data.token, true);
      // console.log(jwtDecode(response.data.token).user);
    })
    .catch((error) => {
      callback(error.response.data, false);
      console.log(error.response.data);
    });
};
export const getUser = (token) => {
  const decoded = jwtDecode(token).user;
  return decoded;
};
// export default login;
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOjEsInVzZXIiOiJqb2huZCIsImlhdCI6MTcyMzIzNDAzN30.fOcyRG8Rh1sVTCj0TZodrbVpG2B_6Vzt0acYG1H2dWE
// m38rmF$
