
import React, { useState } from 'react';

const RsvpForm: React.FC = () => {
    const [name, setName] = useState('');
    const [confirmation, setConfirmation] = useState('');
    const [guests, setGuests] = useState(1);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !confirmation) {
            setError('Nama dan Konfirmasi Kehadiran wajib diisi.');
            return;
        }
        setError('');
        console.log({ name, confirmation, guests });
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="text-center p-8 bg-black/30 rounded-lg">
                <h3 className="font-playfair text-3xl text-yellow-300">Terima Kasih!</h3>
                <p className="mt-4 text-lg">Terima kasih atas konfirmasi kehadiran Anda. Kehadiran Anda sangat berarti bagi kami.</p>
            </div>
        );
    }

    return (
        <>
            <h2 className="font-playfair text-5xl md:text-6xl text-white mb-4">Konfirmasi Kehadiran</h2>
            <p className="text-lg mb-8 max-w-2xl mx-auto">Kami sangat mengharapkan kehadiran Anda di hari bahagia kami. Mohon isi form di bawah ini untuk mengkonfirmasi kehadiran Anda.</p>
            <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto text-left space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300">Nama Lengkap</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-1 block w-full bg-white/10 border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300">Konfirmasi Kehadiran</label>
                    <div className="mt-2 flex gap-4">
                        <label className="flex items-center">
                            <input type="radio" name="confirmation" value="Hadir" onChange={(e) => setConfirmation(e.target.value)} className="h-4 w-4 text-yellow-400 focus:ring-yellow-300 border-gray-300" required/>
                            <span className="ml-2 text-white">Ya, Saya akan Hadir</span>
                        </label>
                        <label className="flex items-center">
                            <input type="radio" name="confirmation" value="Tidak Hadir" onChange={(e) => setConfirmation(e.target.value)} className="h-4 w-4 text-yellow-400 focus:ring-yellow-300 border-gray-300"/>
                            <span className="ml-2 text-white">Maaf, Tidak Bisa Hadir</span>
                        </label>
                    </div>
                </div>
                 {confirmation === 'Hadir' && (
                    <div>
                        <label htmlFor="guests" className="block text-sm font-medium text-gray-300">Jumlah Tamu (termasuk Anda)</label>
                        <select
                            id="guests"
                            value={guests}
                            onChange={(e) => setGuests(Number(e.target.value))}
                            className="mt-1 block w-full bg-white/10 border-white/20 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300"
                        >
                            <option value={1}>1 Orang</option>
                            <option value={2}>2 Orang</option>
                        </select>
                    </div>
                 )}
                {error && <p className="text-red-400 text-sm">{error}</p>}
                <div className="text-center">
                    <button type="submit" className="bg-yellow-400 text-gray-900 font-bold py-3 px-10 rounded-full hover:bg-yellow-300 transition duration-300 transform hover:scale-105">
                        Kirim Konfirmasi
                    </button>
                </div>
            </form>
        </>
    );
};

export default RsvpForm;
