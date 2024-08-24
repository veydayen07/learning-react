/* eslint-disable no-unused-vars */
import { useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const ToggleButton = () => {
  const [darkMode, setDarkmode] = useState(false);
  return (
    <button
      className={`${
        darkMode ? "bg-white" : "bg-slate-800"
      } w-16 h-8 rounded-full px-1`}
    >
      <div
        className={`${
          darkMode ? "bg-slate-800" : "bg-white"
        } w-6 h-6 rounded-full flex justify-center`}
      ></div>
    </button>
  );
};
export default ToggleButton;
