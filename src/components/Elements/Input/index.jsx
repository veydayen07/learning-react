/* eslint-disable no-unused-vars */
import PropTypes from "prop-types";
import Label from "./Label";
import Input from "./Input";

const InputForm = (props) => {
  const { title, name, type, placeholder } = props;
  return (
    <div className="mb-6">
      <Label htmlFor={title}>{name}</Label>
      <Input name={title} id={title} type={type} placeholder={placeholder} />
    </div>
  );
};
InputForm.propTypes = {
  title: PropTypes.string.isRequired,
  name: PropTypes.string.isRequired,
  type: PropTypes.string.isRequired,
  placeholder: PropTypes.string.isRequired,
};
export default InputForm;
