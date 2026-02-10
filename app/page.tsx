"use client";

import { useState } from "react";

type SquareValue = "X" | "O" | null;

function Square({
  value,
  onSquareClick,
  isWinning,
}: {
  value: SquareValue;
  onSquareClick: () => void;
  isWinning: boolean;
}) {
  return (
    <button
      className={`w-24 h-24 text-4xl font-bold border-2 border-gray-400 
        ${isWinning ? "bg-green-200" : "bg-white hover:bg-gray-100"}
        ${value === "X" ? "text-blue-600" : "text-red-600"}
        transition-colors duration-200`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

function calculateWinner(squares: SquareValue[]): {
  winner: SquareValue;
  line: number[];
} | null {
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

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function TicTacToe() {
  const [squares, setSquares] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);

  const result = calculateWinner(squares);
  const winner = result?.winner;
  const winningLine = result?.line || [];
  const isDraw = !winner && squares.every((square) => square !== null);

  function handleClick(i: number) {
    if (squares[i] || winner) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    setSquares(nextSquares);
    setXIsNext(!xIsNext);
  }

  function resetGame() {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  }

  let status: string;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (isDraw) {
    status = "Draw!";
  } else {
    status = `Next player: ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Tic Tac Toe
        </h1>

        <div
          className={`text-xl font-semibold text-center mb-4 ${
            winner ? "text-green-600" : isDraw ? "text-orange-500" : "text-gray-700"
          }`}
        >
          {status}
        </div>

        <div className="grid grid-cols-3 gap-1 mb-6">
          {squares.map((square, i) => (
            <Square
              key={i}
              value={square}
              onSquareClick={() => handleClick(i)}
              isWinning={winningLine.includes(i)}
            />
          ))}
        </div>

        <button
          onClick={resetGame}
          className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg 
            hover:bg-indigo-700 transition-colors duration-200"
        >
          New Game
        </button>
      </div>
    </div>
  );
}
