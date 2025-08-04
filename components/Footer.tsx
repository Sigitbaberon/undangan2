
import React from 'react';

interface FooterProps {
  groomName: string;
  brideName: string;
}

const Footer: React.FC<FooterProps> = ({ groomName, brideName }) => {
  return (
    <footer className="w-full bg-gray-900 text-white text-center py-12 px-4">
      <p className="text-lg">Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.</p>
      <p className="mt-4 text-lg">Atas kehadiran dan doa restunya, kami ucapkan terima kasih.</p>
      <h3 className="font-playfair text-4xl mt-8 text-yellow-300">
        {groomName} & {brideName}
      </h3>
      <p className="mt-8 text-sm text-gray-400">&copy; {new Date().getFullYear()} Digital Invitation. Created with ❤️.</p>
    </footer>
  );
};

export default Footer;
