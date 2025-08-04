
import React from 'react';
import MusicOnIcon from './icons/MusicOnIcon';
import MusicOffIcon from './icons/MusicOffIcon';

interface MusicToggleProps {
  isPlaying: boolean;
  onToggle: () => void;
}

const MusicToggle: React.FC<MusicToggleProps> = ({ isPlaying, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-6 right-6 bg-yellow-400 text-gray-900 w-14 h-14 rounded-full flex items-center justify-center shadow-lg z-50 transition-transform transform hover:scale-110"
      aria-label="Toggle Music"
    >
      {isPlaying ? <MusicOnIcon className="w-7 h-7" /> : <MusicOffIcon className="w-7 h-7" />}
    </button>
  );
};

export default MusicToggle;
