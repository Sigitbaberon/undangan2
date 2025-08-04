import React from 'react';
import type { CoupleData } from '../types';

interface HeroProps {
  coupleData: CoupleData;
  onOpen: () => void;
  guestName: string;
}

const Hero: React.FC<HeroProps> = ({ coupleData, onOpen, guestName }) => {
  return (
    <div className="h-screen w-full flex flex-col items-center justify-center text-white bg-cover bg-center bg-no-repeat fixed top-0 left-0" style={{backgroundImage: "url('https://picsum.photos/id/1018/1200/800')"}}>
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 text-center p-4 flex flex-col items-center justify-center h-full">
        <h2 className="text-xl md:text-2xl font-light tracking-widest">THE WEDDING OF</h2>
        <h1 className="font-playfair text-6xl md:text-8xl my-4">{coupleData.bride.name} & {coupleData.groom.name}</h1>
        <div className="mt-8 text-lg">
          <p>Kepada Yth. Bapak/Ibu/Saudara/i</p>
          <p className="font-bold text-2xl mt-2">{guestName || 'Tamu Undangan'}</p>
          <p className="mt-2">di Tempat</p>
        </div>
        <button
          onClick={onOpen}
          className="mt-12 bg-white text-gray-800 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105"
        >
          Buka Undangan
        </button>
      </div>
    </div>
  );
};

export default Hero;
