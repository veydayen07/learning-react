import { useState, useEffect, useRef } from "react";

function Test2() {
  const [inputValue, setInputValue] = useState("");
  const previousInputValue = useRef("");

  useEffect(() => {
    previousInputValue.current = inputValue;
  }, [inputValue]);

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h2>Nilai Sekarang: {inputValue}</h2>
      <h2>Nilai Sebelumnya: {previousInputValue.current}</h2>
    </>
  );
}
export default Test2;
