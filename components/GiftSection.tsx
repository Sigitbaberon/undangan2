
import React, { useState } from 'react';
import GiftIcon from './icons/GiftIcon';

interface GiftSectionProps {
  bankAccount: {
    bank: string;
    number: string;
    name: string;
  };
}

const GiftSection: React.FC<GiftSectionProps> = ({ bankAccount }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bankAccount.number);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <h2 className="font-playfair text-5xl md:text-6xl text-white mb-4">Hadiah Pernikahan</h2>
      <p className="text-lg mb-8 max-w-2xl mx-auto">Doa restu Anda adalah hadiah terindah bagi kami. Namun, jika Anda ingin memberikan tanda kasih, kami telah menyediakan fasilitas di bawah ini untuk memudahkan Anda.</p>
      <div className="bg-black/20 backdrop-blur-md rounded-xl p-8 border border-white/20 w-full max-w-md mx-auto shadow-lg text-center">
        <GiftIcon className="w-16 h-16 mx-auto text-yellow-300 mb-4" />
        <p className="text-lg">Kirim Hadiah ke:</p>
        <p className="text-2xl font-bold font-playfair mt-2">{bankAccount.bank}</p>
        <p className="text-3xl font-semibold my-2 tracking-wider">{bankAccount.number}</p>
        <p className="text-lg">a/n {bankAccount.name}</p>
        <button
          onClick={handleCopy}
          className="mt-6 w-full bg-white text-gray-900 font-semibold py-3 px-6 rounded-full hover:bg-gray-200 transition duration-300"
        >
          {copied ? 'Nomor Tersalin!' : 'Salin Nomor Rekening'}
        </button>
      </div>
    </>
  );
};

export default GiftSection;
