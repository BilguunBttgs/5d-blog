import { useState } from "react";

export const TestComp = () => {
  const [color, setColor] = useState("bg-black");

  const changeColor = (color) => {
    setColor(color);
  };
  return (
    <div className={`w-20 h-20 ${color}`}>
      Box
      <button onClick={() => changeColor("bg-red-400")}>Red</button>
      <button onClick={() => changeColor("bg-green-400")}>Green</button>
      <button onClick={() => changeColor("bg-green-400")}>Red</button>
    </div>
  );
};
