
import React from 'react';
import { useCountdown } from '../hooks/useCountdown';

interface CountdownProps {
  targetDate: string;
}

const CountdownItem: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center justify-center bg-white bg-opacity-10 rounded-lg p-4 w-24 h-24 backdrop-blur-sm border border-white/20">
        <span className="font-playfair text-4xl font-bold">{value.toString().padStart(2, '0')}</span>
        <span className="text-sm uppercase tracking-wider">{label}</span>
    </div>
);

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="flex justify-center items-center gap-4 md:gap-8 my-8 text-white">
      <CountdownItem value={days} label="Hari" />
      <CountdownItem value={hours} label="Jam" />
      <CountdownItem value={minutes} label="Menit" />
      <CountdownItem value={seconds} label="Detik" />
    </div>
  );
};

export default Countdown;
