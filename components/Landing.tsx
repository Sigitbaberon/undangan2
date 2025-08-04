import React, { useEffect, useState } from 'react';
import type { CoupleData } from '../types';

const Landing: React.FC = () => {
    const [sampleSlug, setSampleSlug] = useState<string | null>(null);

    useEffect(() => {
        try {
            const data: CoupleData[] = JSON.parse(localStorage.getItem('wedding_invitations_data') || '[]');
            if (data.length > 0) {
                setSampleSlug(data[0].slug);
            }
        } catch (e) {
            console.error("Failed to parse data from localStorage", e);
        }
    }, []);

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center text-white bg-cover bg-center bg-no-repeat" style={{backgroundImage: "url('https://picsum.photos/id/1018/1200/800')"}}>
            <div className="absolute inset-0 bg-black bg-opacity-60"></div>
            <div className="relative z-10 text-center p-8 bg-black/20 backdrop-blur-md rounded-xl border border-white/20 shadow-2xl">
                <h1 className="font-playfair text-5xl md:text-6xl mb-4">Platform Undangan Digital</h1>
                <p className="text-xl mb-8 max-w-lg">Buat dan kelola undangan pernikahan digital Anda yang modern dan elegan dengan mudah.</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {sampleSlug && (
                        <a href={`/${sampleSlug}`} className="bg-white text-gray-800 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-all duration-300 transform hover:scale-105">
                            Lihat Contoh Undangan
                        </a>
                    )}
                    <a href="/dashboard" className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition duration-300 transform hover:scale-105">
                        Buka Dashboard
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Landing;
