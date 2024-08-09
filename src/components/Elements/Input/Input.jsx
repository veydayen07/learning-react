/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
import React from "react";
import PropTypes from "prop-types";
import { forwardRef } from "react";
// eslint-disable-next-line react/display-name
const Input = forwardRef((props, ref) => {
  const { id, type, placeholder } = props;
  return (
    <input
      id={id}
      name={id}
      type={type}
      className="text-sm border outline-blue-400 rounded w-full py-2 px-3 text-slate-700 placeholder:opacity-50"
      placeholder={placeholder}
      ref={ref}
    />
  );
});
Input.propTypes = {
  id: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
};
export default Input;
