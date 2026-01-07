"use client";

import { useState, useMemo, useEffect } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import type { Piece, Square } from "react-chessboard/dist/chessboard/types";

export default function ChessGame() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  function makeRandomMove() {
    const possibleMoves = game.moves({ verbose: true });
    if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0)
      return;
    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    const move = possibleMoves[randomIndex];
    game.move(move.san);
    setFen(game.fen());
  }

  function onDrop(sourceSquare: Square, targetSquare: Square, piece: Piece) {
    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      });

      if (move === null) return false;

      setFen(game.fen());

      if (game.isGameOver()) {
        return false;
      }
      
      setTimeout(makeRandomMove, 500);
      return true;
    } catch (error) {
      return false;
    }
  }

  if (!isClient) {
    return null;
  }

  return (
    <div
      style={{
        transform: "perspective(1000px) rotateX(25deg)",
        width: "100%",
        maxWidth: "500px",
      }}
      className="shadow-2xl rounded-lg overflow-hidden border-4 border-primary"
    >
      <Chessboard
        position={fen}
        onPieceDrop={onDrop}
        boardWidth={500}
        customBoardTheme={{
          darkSquare: "#8B0000",
          lightSquare: "#F5F5DC",
        }}
        customPieces={{
          wP: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wP.svg)", backgroundSize: 'contain' }} />,
          wR: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wR.svg)", backgroundSize: 'contain' }} />,
          wN: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wN.svg)", backgroundSize: 'contain' }} />,
          wB: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wB.svg)", backgroundSize: 'contain' }} />,
          wQ: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wQ.svg)", backgroundSize: 'contain' }} />,
          wK: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/wK.svg)", backgroundSize: 'contain' }} />,
          bP: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bP.svg)", backgroundSize: 'contain' }} />,
          bR: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bR.svg)", backgroundSize: 'contain' }} />,
          bN: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bN.svg)", backgroundSize: 'contain' }} />,
          bB: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bB.svg)", backgroundSize: 'contain' }} />,
          bQ: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bQ.svg)", backgroundSize: 'contain' }} />,
          bK: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url(/pieces/bK.svg)", backgroundSize: 'contain' }} />,
        }}
      />
    </div>
  );
}
