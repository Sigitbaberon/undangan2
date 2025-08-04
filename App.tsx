import React, { useState, useRef, useEffect } from 'react';
import { coupleData as seedData } from './data/coupleData';
import Hero from './components/Hero';
import CoupleInfo from './components/CoupleInfo';
import EventDetails from './components/EventDetails';
import Gallery from './components/Gallery';
import RsvpForm from './components/RsvpForm';
import GiftSection from './components/GiftSection';
import Guestbook from './components/Guestbook';
import MusicToggle from './components/MusicToggle';
import Countdown from './components/Countdown';
import Footer from './components/Footer';
import SectionWrapper from './components/SectionWrapper';
import Dashboard from './components/Dashboard';
import Landing from './components/Landing';
import type { CoupleData } from './types';

const App: React.FC = () => {
    const [path, setPath] = useState(window.location.pathname);
    const [currentCouple, setCurrentCouple] = useState<CoupleData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const [isOpen, setIsOpen] = useState(false);
    const [isMusicPlaying, setIsMusicPlaying] = useState(false);
    const [guestName, setGuestName] = useState('Tamu Undangan');
    const audioRef = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        // Seed initial data if localStorage is empty
        if (!localStorage.getItem('wedding_invitations_data')) {
            const initialSlug = (seedData.groom.name + '-' + seedData.bride.name).toLowerCase().replace(/ /g, '-');
            const defaultCouple: CoupleData = { ...seedData, id: Date.now().toString(), slug: initialSlug };
            localStorage.setItem('wedding_invitations_data', JSON.stringify([defaultCouple]));
        }

        // Simple routing
        const currentPath = window.location.pathname;
        setPath(currentPath);

        if (currentPath.startsWith('/dashboard')) {
            setIsLoading(false);
        } else if (currentPath === '/') {
            setIsLoading(false);
        } else {
            // It's an invitation page
            const slug = currentPath.substring(1);
            try {
                const allData: CoupleData[] = JSON.parse(localStorage.getItem('wedding_invitations_data') || '[]');
                const data = allData.find(c => c.slug === slug);

                if (data) {
                    setCurrentCouple(data);
                    const urlParams = new URLSearchParams(window.location.search);
                    const to = urlParams.get('to');
                    if (to) {
                        setGuestName(to.replace(/_/g, ' '));
                    }
                } else {
                    setError(`Undangan untuk "${slug}" tidak ditemukan. Pastikan URL benar atau buat undangan baru di dashboard.`);
                }
            } catch (e) {
                console.error("Failed to parse data from localStorage", e);
                setError("Gagal memuat data undangan.");
            } finally {
                setIsLoading(false);
            }
        }
    }, []);

    const handleOpenInvitation = () => {
        setIsOpen(true);
        setIsMusicPlaying(true);
        audioRef.current?.play().catch(error => console.error("Audio play failed:", error));
        // Scroll to main content smoothly
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    };

    const toggleMusic = () => {
        if (isMusicPlaying) {
            audioRef.current?.pause();
        } else {
            audioRef.current?.play().catch(error => console.error("Audio play failed:", error));
        }
        setIsMusicPlaying(!isMusicPlaying);
    };

    if (isLoading) {
        return <div className="h-screen w-full flex items-center justify-center bg-gray-900 text-white">Memuat...</div>;
    }
    
    if (path.startsWith('/dashboard')) {
        return <Dashboard />;
    }

    if (path === '/') {
        return <Landing />;
    }
    
    if (error) {
        return (
             <div className="h-screen w-full flex flex-col items-center justify-center text-center bg-gray-900 text-white p-4">
                <h1 className="text-4xl font-playfair mb-4">Oops! Terjadi Kesalahan</h1>
                <p className="text-lg mb-8">{error}</p>
                <a href="/dashboard" className="bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-300 transition duration-300">
                    Buka Dashboard
                </a>
            </div>
        );
    }

    if (!currentCouple) {
        return null; // Should not happen if error handling is correct
    }

    return (
        <div className="bg-gray-800 antialiased">
            <audio ref={audioRef} src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" loop />
            
            <Hero coupleData={currentCouple} onOpen={handleOpenInvitation} guestName={guestName} />
            
            <div className={`transition-opacity duration-1000 ${isOpen ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>
                <main>
                    <MusicToggle isPlaying={isMusicPlaying} onToggle={toggleMusic} />

                    <SectionWrapper id="couple">
                      <CoupleInfo bride={currentCouple.bride} groom={currentCouple.groom} />
                    </SectionWrapper>
                    
                    <SectionWrapper id="events">
                      <EventDetails akad={currentCouple.akad} resepsi={currentCouple.resepsi} />
                      <Countdown targetDate={currentCouple.weddingDate} />
                    </SectionWrapper>

                    <SectionWrapper id="gallery">
                      <Gallery photos={currentCouple.galleryPhotos} />
                    </SectionWrapper>

                    <SectionWrapper id="rsvp">
                      <RsvpForm />
                    </SectionWrapper>

                    <SectionWrapper id="gifts">
                      <GiftSection bankAccount={currentCouple.bankAccount} />
                    </SectionWrapper>

                    <SectionWrapper id="guestbook">
                      <Guestbook coupleData={currentCouple} />
                    </SectionWrapper>

                    <Footer groomName={currentCouple.groom.name} brideName={currentCouple.bride.name} />
                </main>
            </div>
        </div>
    );
};

export default App;
