
import React from 'react';
import type { EventInfo } from '../types';
import CalendarIcon from './icons/CalendarIcon';
import MapPinIcon from './icons/MapPinIcon';

const EventCard: React.FC<{ event: EventInfo }> = ({ event }) => {
    const googleCalendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Pernikahan: ${event.name}`)}&dates=${new Date().toISOString().replace(/-|:|\.\d\d\d/g,"")}/${new Date().toISOString().replace(/-|:|\.\d\d\d/g,"")}&details=${encodeURIComponent(`Acara: ${event.name}\nAlamat: ${event.address}`)}&location=${encodeURIComponent(event.address)}`;

    return (
        <div className="bg-black/20 backdrop-blur-md rounded-xl p-8 border border-white/20 w-full shadow-lg">
            <h3 className="font-playfair text-4xl text-yellow-300 mb-4">{event.name}</h3>
            <p className="text-xl font-semibold">{event.day}, {event.date}</p>
            <p className="text-lg mb-4">{event.time}</p>
            <p className="text-md leading-relaxed">{event.address}</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-6">
                <a href={googleCalendarUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold py-2 px-6 rounded-full hover:bg-gray-200 transition duration-300">
                    <CalendarIcon className="w-5 h-5"/>
                    <span>Tambah ke Kalender</span>
                </a>
                <a href={event.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white font-semibold py-2 px-6 rounded-full hover:bg-white hover:text-gray-900 transition duration-300">
                    <MapPinIcon className="w-5 h-5"/>
                    <span>Lihat Peta</span>
                </a>
            </div>
        </div>
    );
};

const EventDetails: React.FC<{ akad: EventInfo; resepsi: EventInfo }> = ({ akad, resepsi }) => {
  return (
    <>
      <h2 className="font-playfair text-5xl md:text-6xl text-white mb-12">Save The Date</h2>
      <div className="flex flex-col md:flex-row gap-8">
        <EventCard event={akad} />
        <EventCard event={resepsi} />
      </div>
    </>
  );
};

export default EventDetails;
