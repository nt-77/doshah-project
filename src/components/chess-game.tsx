
"use client";

import { useState, useMemo, useEffect, useCallback, useRef } from "react";
import { Chessboard } from "react-chessboard";
import { Chess } from "chess.js";
import type { Piece, Square } from "react-chessboard/dist/chessboard/types";
import { Button } from "./ui/button";
import "./custom-chess-theme.css";
import { cn } from "@/lib/utils";

const CheckmateOverlay = ({ onPlayAgain }: { onPlayAgain: () => void }) => {
    return (
        <div className="group absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-20">
            <h2 className="font-headline text-6xl text-primary" style={{ textShadow: '0 0 15px hsl(var(--primary))' }}>CHECKMATE.</h2>
            <p className="text-xl text-yellow-200 mt-2 mb-8">The Crown is Yours.</p>
            <Button
                onClick={onPlayAgain}
                variant="outline"
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-transparent border-yellow-200/50 text-yellow-200 hover:bg-yellow-200 hover:text-black"
            >
                Play Again
            </Button>
        </div>
    );
};

export default function ChessGame() {
  const game = useMemo(() => new Chess(), []);
  const [fen, setFen] = useState(game.fen());
  const [isClient, setIsClient] = useState(false);
  const [gameStatus, setGameStatus] = useState("White to Move");
  const [showCheckmate, setShowCheckmate] = useState(false);

  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const playSound = () => {
    audioRef.current?.play().catch(e => console.error("Error playing sound:", e));
  };
  
  const updateStatus = useCallback(() => {
    let status = "";
    const turn = game.turn() === "w" ? "White" : "Black";

    if (game.isCheckmate()) {
      status = `Checkmate! ${turn === 'White' ? 'Black' : 'White'} wins.`;
      setShowCheckmate(true);
      playSound();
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
    playSound();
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
      playSound();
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
    setShowCheckmate(false);
    updateStatus();
  }

  if (!isClient) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio: '1 / 1',
          maxWidth: "600px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
          border: "10px solid hsl(var(--primary))",
          borderRadius: "8px",
        }}
      >
        {showCheckmate && <CheckmateOverlay onPlayAgain={resetGame} />}
        <Chessboard
          position={fen}
          onPieceDrop={onDrop}
          boardWidth={undefined} // Let the container define the size
          customBoardTheme={{
            darkSquare: "#A52A2A", 
            lightSquare: "#F5DEB3", 
          }}
          pieceTheme="merida"
        />
        <audio ref={audioRef} src="https://images.chesscomfiles.com/chess-themes/sounds/_MP3_/default/move-self.mp3" preload="auto" />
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
