import { useState } from "react";

export default function Square() {
  const [value, setValue] = useState("");

  function handleClick() {
    if (!value) {
      setValue("X");
    }
  }

  return (
    <button className="square" onClick={handleClick}>
      {value}
    </button>
  );
}
