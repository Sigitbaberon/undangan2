
import React, { useState, useEffect, useCallback } from 'react';
import { generateSampleWishes } from '../services/geminiService';
import type { GuestWish } from '../types';
import type { CoupleData } from '../types';

const Guestbook: React.FC<{ coupleData: CoupleData }> = ({ coupleData }) => {
    const [wishes, setWishes] = useState<GuestWish[]>([]);
    const [name, setName] = useState('');
    const [message, setMessage] = useState('');
    const [isLoading, setIsLoading] = useState(true);

    const fetchWishes = useCallback(async () => {
        setIsLoading(true);
        const sampleWishes = await generateSampleWishes(coupleData.groom.name, coupleData.bride.name);
        setWishes(sampleWishes);
        setIsLoading(false);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [coupleData.groom.name, coupleData.bride.name]);

    useEffect(() => {
        fetchWishes();
    }, [fetchWishes]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name && message) {
            const newWish: GuestWish = {
                name,
                message,
                timestamp: new Date(),
            };
            setWishes(prevWishes => [newWish, ...prevWishes]);
            setName('');
            setMessage('');
        }
    };
    
    return (
        <>
            <h2 className="font-playfair text-5xl md:text-6xl text-white mb-8">Buku Tamu & Ucapan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-black/20 backdrop-blur-md rounded-xl p-8 border border-white/20 w-full shadow-lg text-left">
                    <h3 className="font-playfair text-3xl text-yellow-300 mb-6">Kirim Ucapan Anda</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="guestName" className="block text-sm font-medium text-gray-300">Nama Anda</label>
                            <input
                                type="text"
                                id="guestName"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="mt-1 block w-full bg-white/10 border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="guestMessage" className="block text-sm font-medium text-gray-300">Pesan & Doa</label>
                            <textarea
                                id="guestMessage"
                                rows={4}
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="mt-1 block w-full bg-white/10 border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300"
                                required
                            ></textarea>
                        </div>
                        <div className="text-right">
                             <button type="submit" className="bg-yellow-400 text-gray-900 font-bold py-2 px-6 rounded-full hover:bg-yellow-300 transition duration-300">
                                Kirim
                            </button>
                        </div>
                    </form>
                </div>

                <div className="bg-black/20 backdrop-blur-md rounded-xl p-8 border border-white/20 w-full shadow-lg">
                    <h3 className="font-playfair text-3xl text-yellow-300 mb-6 text-left">Ucapan & Doa</h3>
                    <div className="h-96 overflow-y-auto pr-4 space-y-4">
                        {isLoading ? (
                             <div className="flex justify-center items-center h-full">
                                <p>Memuat ucapan...</p>
                            </div>
                        ) : (
                            wishes.map((wish, index) => (
                                <div key={index} className="bg-white/5 p-4 rounded-lg text-left">
                                    <p className="font-bold text-yellow-300">{wish.name}</p>
                                    <p className="text-gray-200 mt-1">{wish.message}</p>
                                    <p className="text-xs text-gray-400 mt-2 text-right">{wish.timestamp.toLocaleTimeString()}</p>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Guestbook;
