import { useEffect, useRef, useState } from "react";

function AppTest() {
  const [inputValue, setInputValue] = useState("");
  const count = useRef(0);

  useEffect(() => {
    count.current = count.current + 1;
  });

  return (
    <>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h1>Jumlah Render: {count.current}</h1>
    </>
  );
}

export default AppTest;
