// /* eslint-disable no-unused-vars */
// /** @type {React.MutableRefObject<HTMLButtonElement | null>} */
// import { useEffect, useState } from "react";
// import { useRef } from "react";
// import { MdDarkMode, MdLightMode } from "react-icons/md";

// const ToggleButton = () => {
//   const [darkMode, setDarkmode] = useState(false);
//   const toggleRef = useRef(null);
//   toggleRef.current.addEventListener("click", () => {
//     setDarkmode(!darkMode);
//   });

//   function ToggleDarkMode() {
//     if (darkMode) {
//       return (
//         <button
//           className="bg-gray-500 w-16 h-8 rounded-full px-1 ml-0 transition-all duration-500"
//           ref={toggleRef}
//         >
//           <div className="bg-slate-800 w-6 h-6 rounded-full flex justify-center transition-all duration-500">
//             <MdLightMode className="transition-all duration-500" />
//           </div>
//         </button>
//       );
//     } else {
//       return (
//         <button
//           className="bg-slate-800 flex w-16 h-8 rounded-full px-1 justify-end items-center"
//           ref={toggleRef}
//         >
//           <div className="bg-white w-6 h-6 rounded-full flex justify-center  transition-all duration-500">
//             <MdDarkMode className="transition-all duration-500" />
//           </div>
//         </button>
//       );
//     }
//   }
//   return <ToggleDarkMode />;
// };
// export default ToggleButton;

// ------------------------- //////// ----------------------------
// import { useState } from "react";
// import { MdDarkMode, MdLightMode } from "react-icons/md";

// const ToggleButton = () => {
//   const [darkMode, setDarkmode] = useState(false);

//   const handleToggle = () => {
//     setDarkmode((prevMode) => !prevMode);
//   };

//   return (
//     <button
//       onClick={handleToggle}
//       className={`${
//         darkMode ? "bg-slate-800 " : "bg-gray-500"
//       } relative w-16 h-8 rounded-full px-1 flex items-center transition-colors duration-500`}
//     >
//       <div
//         className={`absolute w-full h-full flex items-center transition-all duration-500 ${
//           darkMode ? "translate-x-full" : "translate-x-0"
//         }`}
//       >
//         <div className="bg-white w-6 h-6 rounded-full flex justify-center items-center">
//           {darkMode ? (
//             <MdDarkMode className="text-slate-800 transition-all duration-500" />
//           ) : (
//             <MdLightMode className="text-black transition-all duration-500" />
//           )}
//         </div>
//       </div>
//     </button>
//   );
// };

// export default ToggleButton;

// ----------===============-=====================
import { useState } from "react";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const ToggleButton = () => {
  const [darkMode, setDarkmode] = useState(false);

  const handleToggle = () => {
    setDarkmode((prevMode) => !prevMode);
  };

  return (
    <button
      onClick={handleToggle}
      className={`${
        darkMode ? "bg-slate-800" : "bg-gray-500"
      } relative w-16 h-8 rounded-full px-1 flex items-center transition-colors duration-500`} //rumusnya translate parent - child
      //  pada case ini parent w-16 dengan 4rem - px-1 (0.25rem * 2) - childnya yang memiliki w-6 atau 1.5rem = 2rem jadi translate-x-8 yang bernilai 2rem
    >
      <div
        className={`absolute w-6 h-6 bg-white rounded-full flex justify-center items-center transition-transform duration-500 ${
          darkMode ? "translate-x-8" : "translate-x-0"
        }`}
      >
        {darkMode ? (
          <MdDarkMode className="text-slate-800" />
        ) : (
          <MdLightMode className="text-black" />
        )}
      </div>
    </button>
  );
};

export default ToggleButton;
