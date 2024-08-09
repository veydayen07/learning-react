import axios from "axios";
const login = (data) => {
  axios
    .post("https://fakestoreapi.com/auth/login", data)
    .then((response) => {
      console.log(response);
    })
    .catch((error) => {
      console.log(error);
    });
};
export default login;
