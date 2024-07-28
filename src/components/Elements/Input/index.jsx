/* eslint-disable no-unused-vars */
import PropTypes from "prop-types";
import Label from "./Label";
import Input from "./Input";
import { forwardRef } from "react";

// eslint-disable-next-line react/display-name
const InputForm = forwardRef((props, ref) => {
  const { title, name, type, placeholder } = props;
  return (
    <div className="mb-6">
      <Label htmlFor={title}>{name}</Label>
      <Input
        name={title}
        id={title}
        type={type}
        placeholder={placeholder}
        ref={ref}
      />
    </div>
  );
});
InputForm.propTypes = {
  title: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
};
export default InputForm;
