import Square from "./Square";
import { useState } from "react";

export default function Board() {
  const [xIsNext, setXIsNext] = useState(true);
  const [squares, setSquares] = useState(Array(9).fill(null));

  function calculateWinner(squares) {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }
    return null;
  }

  function handleSquareClick(i) {
    if (squares[i] || calculateWinner(squares)) return;
    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "O";
    } else {
      nextSquares[i] = "X";
    }
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  return (
    <>
      <div>{status}</div>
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
