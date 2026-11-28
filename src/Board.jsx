import Square from "./Square";
import { useState } from "react";

export default function Board() {
  const [squares, setSquares] = useState(Array(9).fill(null));

  function handleSquareClick(i) {
    const nextSquares = squares.slice();
    nextSquares[i] = "X";
    setSquares(nextSquares);
  }

  return (
    <>
      <div className="board-row">
        <Square
          value={squares[0]}
          handleClick={() => handleSquareClick(0)}
        ></Square>
        <Square
          value={squares[1]}
          handleClick={() => handleSquareClick(1)}
        ></Square>
        <Square
          value={squares[2]}
          handleClick={() => handleSquareClick(2)}
        ></Square>
      </div>
      <div className="board-row">
        <Square
          value={squares[3]}
          handleClick={() => handleSquareClick(3)}
        ></Square>
        <Square
          value={squares[4]}
          handleClick={() => handleSquareClick(4)}
        ></Square>
        <Square
          value={squares[5]}
          handleClick={() => handleSquareClick(5)}
        ></Square>
      </div>
      <div className="board-row">
        <Square
          value={squares[6]}
          handleClick={() => handleSquareClick(6)}
        ></Square>
        <Square
          value={squares[7]}
          handleClick={() => handleSquareClick(7)}
        ></Square>
        <Square
          value={squares[8]}
          handleClick={() => handleSquareClick(8)}
        ></Square>
      </div>
    </>
  );
}
