import React from 'react';
import type { BoardProps } from './types';

export const Board = ({ board, playerSymbol, isPlayerInRoom, onCellClick, winner }: BoardProps) => {
  const isCellDisabled = (cell: string) => 
    !!cell || !!winner || !isPlayerInRoom || board.currentTurn !== playerSymbol;

  const handleCellClick = (index: number) => () => {
    onCellClick?.(index);
  };
    
  return (
    <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
      <div className="mb-4">
        <p className="text-lg font-semibold mb-2">
          Current Turn: {board.currentTurn}
        </p>
        {playerSymbol && (
          <p className="text-gray-600">
            You are playing as: <span className="font-bold">{playerSymbol}</span>
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto">
        {board.cells.map((cell, index) => (
          <button
            key={index}
            onClick={handleCellClick(index)}
            disabled={isCellDisabled(cell)}
            className="aspect-square border-2 border-gray-300 rounded-lg text-3xl font-bold hover:bg-gray-50 disabled:cursor-not-allowed disabled:hover:bg-white"
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
};
