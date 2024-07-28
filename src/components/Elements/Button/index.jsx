import PropTypes from "prop-types";
// class Button extends React.Component {
//   render() {
//     return (
//       <button
//         className="h-10 px-6 font-semibold rounded-md bg-slate-600 text-white"
//         type="submit"
//       >
//         Buy now
//       </button>
//     );
//   }
// }
// function ButtonBlack() {
//   return (
//     <button
//       className="h-10 px-6 font-semibold rounded-md bg-black text-white"
//       type="submit"
//     >
//       Buy now
//     </button>
//   );
// }
// const ButtonRed = () => {
//   return (
//     <button
//       className="h-10 px-6 font-semibold rounded-md bg-red-700 text-white"
//       type="submit"
//     >
//       Buy now
//     </button>
//   );
// };
const Button = (props) => {
  const {
    classname = "bg-black",
    children = "...",
    type = "button",

    // eslint-disable-next-line react/prop-types
    onClick = () => {},
  } = props;

  return (
    <button
      className={`h-10 px-6 font-semibold rounded-md ${classname}  text-white`}
      type={type}
      onClick={onClick}
    >
      {/* {props.children} bawaan dari props */}
      {children}
    </button>
  );
};
Button.propTypes = {
  classname: PropTypes.string.isRequired,
  children: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  onClick: PropTypes.func,
};
// Button.propTypes = {
//   classname: PropTypes.string.isRequired,
//   children: PropTypes.string.isRequired,
//   type: PropTypes.string.isRequired,
//   onClick,
//   // onClick: PropTypes.func.isRequired,
// };
export default Button;
