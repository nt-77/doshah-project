
"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import type { Piece, Square } from "react-chessboard/dist/chessboard/types";
import { Button } from "./ui/button";
import "./custom-chess-theme.css";

export default function ChessGame() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [isClient, setIsClient] = useState(false);
  const [gameStatus, setGameStatus] = useState("");

  const boardWrapperRef = useRef<HTMLDivElement>(null);
  const [boardWidth, setBoardWidth] = useState<number | undefined>(500);

  useEffect(() => {
    setIsClient(true);
    
    function handleResize() {
        if (boardWrapperRef.current) {
            setBoardWidth(boardWrapperRef.current.offsetWidth);
        }
    }

    window.addEventListener('resize', handleResize);
    handleResize(); 

    return () => window.removeEventListener('resize', handleResize);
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
  }, [game, updateStatus]);

  function makeRandomMove() {
    const possibleMoves = game.moves({ verbose: true });
    if (game.isGameOver() || game.isDraw() || possibleMoves.length === 0) {
      return;
    }
    const randomIndex = Math.floor(Math.random() * possibleMoves.length);
    const move = possibleMoves[randomIndex];
    game.move(move.san);
    setFen(game.fen());
    updateStatus();
  }

  function onDrop(sourceSquare: Square, targetSquare: Square) {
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
    <div className="flex flex-col items-center gap-4 w-full" style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', zIndex: 100 }}>
      <div
        ref={boardWrapperRef}
        className="w-full"
        style={{
          border: "5px solid hsl(var(--primary))",
          boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
        }}
      >
        <Chessboard
          position={fen}
          onPieceDrop={onDrop}
          boardWidth={boardWidth} 
          customBoardTheme={{
            darkSquare: "rgba(139, 0, 0, 0.9)", 
            lightSquare: "rgba(245, 245, 220, 0.9)",
          }}
          customPieces={undefined} 
          pieceTheme="merida"
        />
      </div>
       <div className="w-full max-w-lg flex justify-between items-center p-2 bg-card/80 rounded-md shadow-inner backdrop-blur-sm">
         <p className="text-foreground font-semibold text-lg">{gameStatus}</p>
         <Button onClick={resetGame} variant="default" className="bg-primary text-primary-foreground hover:bg-primary/90">
           New Game
         </Button>
       </div>
    </div>
  );
}
