"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import type { Piece, Square } from "react-chessboard/dist/chessboard/types";
import { Button } from "./ui/button";

export default function ChessGame() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [isClient, setIsClient] = useState(false);
  const [gameStatus, setGameStatus] = useState("White to Move");

  useEffect(() => {
    setIsClient(true);
  }, []);

  const updateStatus = useCallback(() => {
    let status = "";
    const turn = game.turn() === "w" ? "White" : "Black";

    if (game.isCheckmate()) {
      status = `Checkmate! ${turn === 'White' ? 'Black' : 'White'} wins.`;
    } else if (game.isDraw()) {
      status = "Draw!";
    } else {
      status = `${turn} to Move`;
      if (game.isCheck()) {
        status += " (Check!)";
      }
    }
    setGameStatus(status);
  }, [game]);

  useEffect(() => {
    updateStatus();
  }, [fen, updateStatus]);

  function makeRandomMove() {
    const possibleMoves = game.moves({ verbose: true });
    if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0) {
      updateStatus();
      return;
    }
    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    const move = possibleMoves[randomIndex];
    game.move(move.san);
    setFen(game.fen());
    updateStatus();
  }

  function onDrop(sourceSquare: Square, targetSquare: Square, piece: Piece) {
    if (game.turn() !== 'w') return false;
    try {
      const move = game.move({
        from: sourceSquare,
        to: targetSquare,
        promotion: "q",
      });

      if (move === null) return false;

      setFen(game.fen());
      updateStatus();

      if (!game.isGameOver()) {
        setTimeout(makeRandomMove, 500);
      }
      return true;
    } catch (error) {
      updateStatus();
      return false;
    }
  }

  function resetGame() {
    game.reset();
    setFen(game.fen());
    updateStatus();
  }

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        style={{
          width: "100%",
          maxWidth: "600px",
        }}
        className="shadow-2xl rounded-lg overflow-hidden border-4 border-black"
      >
        <Chessboard
          position={fen}
          onPieceDrop={onDrop}
          boardWidth={600}
          customBoardTheme={{
            darkSquare: "#A52A2A", 
            lightSquare: "#F5DEB3", 
          }}
           customPieces={{
            wP: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wp.svg')", backgroundSize: 'contain' }} />,
            wR: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wr.svg')", backgroundSize: 'contain' }} />,
            wN: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wn.svg')", backgroundSize: 'contain' }} />,
            wB: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wb.svg')", backgroundSize: 'contain' }} />,
            wQ: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wq.svg')", backgroundSize: 'contain' }} />,
            wK: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/wk.svg')", backgroundSize: 'contain' }} />,
            bP: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bp.svg')", backgroundSize: 'contain' }} />,
            bR: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/br.svg')", backgroundSize: 'contain' }} />,
            bN: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bn.svg')", backgroundSize: 'contain' }} />,
            bB: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bb.svg')", backgroundSize: 'contain' }} />,
            bQ: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bq.svg')", backgroundSize: 'contain' }} />,
            bK: ({ squareWidth }) => <div style={{ width: squareWidth, height: squareWidth, backgroundImage: "url('https://images.chesscomfiles.com/chess-themes/pieces/neo/150/bk.svg')", backgroundSize: 'contain' }} />,
          }}
        />
      </div>
       <div className="w-full max-w-lg flex justify-between items-center p-2 bg-card rounded-md shadow-inner">
         <p className="text-foreground font-semibold text-lg">{gameStatus}</p>
         <Button onClick={resetGame} variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
           New Game
         </Button>
       </div>
    </div>
  );
}
