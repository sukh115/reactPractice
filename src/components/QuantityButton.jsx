import { useState } from "react";

function QuantityButton() {
  const [cnt, setCnt] = useState(0);

  const increase = () => {
    setCnt((prevCnt) => prevCnt + 1);
  };

  const decrease = () => {
    setCnt((prevCnt) => prevCnt - 1);
  };

  return (
    <p>
      <span>cnt: {cnt} </span>
      <button onClick={increase}>+</button>
      <button onClick={decrease}>-</button>
    </p>
  );
}

export default QuantityButton;