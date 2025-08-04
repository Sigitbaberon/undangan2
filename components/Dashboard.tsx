import React, { useState, useEffect } from 'react';
import type { CoupleData } from '../types';
import EditIcon from './icons/EditIcon';
import TrashIcon from './icons/TrashIcon';
import PlusIcon from './icons/PlusIcon';

const initialFormState: CoupleData = {
    id: '',
    slug: '',
    groom: { name: '', fullName: '', father: '', mother: '', order: '', photoUrl: '' },
    bride: { name: '', fullName: '', father: '', mother: '', order: '', photoUrl: '' },
    weddingDate: '',
    akad: { name: 'Akad Nikah', day: '', date: '', time: '', address: '', mapUrl: '' },
    resepsi: { name: 'Resepsi', day: '', date: '', time: '', address: '', mapUrl: '' },
    galleryPhotos: [],
    bankAccount: { bank: '', number: '', name: '' },
};

const generateSlug = (groom: string, bride: string) => {
    if (!groom || !bride) return '';
    return `${groom.toLowerCase().trim().replace(/ /g, '-')}-dan-${bride.toLowerCase().trim().replace(/ /g, '-')}`;
}

const Dashboard: React.FC = () => {
    const [couples, setCouples] = useState<CoupleData[]>([]);
    const [formData, setFormData] = useState<CoupleData>(initialFormState);
    const [isEditing, setIsEditing] = useState<boolean>(false);
    const [galleryInput, setGalleryInput] = useState('');

    useEffect(() => {
        try {
            const data = JSON.parse(localStorage.getItem('wedding_invitations_data') || '[]');
            setCouples(data);
        } catch(e) {
            console.error("Error loading data from local storage", e);
        }
    }, []);

    const handleSelectCouple = (couple: CoupleData) => {
        setFormData(couple);
        setGalleryInput(couple.galleryPhotos.join('\n'));
        setIsEditing(true);
        window.scrollTo(0, 0);
    };

    const handleAddNew = () => {
        setFormData(initialFormState);
        setGalleryInput('');
        setIsEditing(false);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, ...path: string[]) => {
        const { name, value } = e.target;
        setFormData(prev => {
            const newFormData = JSON.parse(JSON.stringify(prev)); // Deep copy
            let current = newFormData;
            for (let i = 0; i < path.length; i++) {
                current = current[path[i]];
            }
            current[name] = value;
            return newFormData;
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalSlug = generateSlug(formData.groom.name, formData.bride.name);
        if(!finalSlug) {
            alert("Nama panggilan Pria dan Wanita wajib diisi untuk membuat URL.");
            return;
        }

        const updatedData = { ...formData, slug: finalSlug, galleryPhotos: galleryInput.split('\n').filter(url => url.trim() !== '') };

        let newCouples: CoupleData[];

        if (isEditing) {
            newCouples = couples.map(c => c.id === updatedData.id ? updatedData : c);
        } else {
            // Check for slug uniqueness on new entry
            if(couples.some(c => c.slug === finalSlug)) {
                alert(`URL "${finalSlug}" sudah digunakan. Harap ganti nama panggilan.`);
                return;
            }
            const newDataWithId = { ...updatedData, id: Date.now().toString() };
            newCouples = [...couples, newDataWithId];
        }

        setCouples(newCouples);
        localStorage.setItem('wedding_invitations_data', JSON.stringify(newCouples));
        alert(`Data undangan untuk ${formData.groom.name} & ${formData.bride.name} berhasil disimpan!`);
        handleAddNew();
    };

    const handleDelete = (id: string) => {
        if (window.confirm("Apakah Anda yakin ingin menghapus data undangan ini?")) {
            const newCouples = couples.filter(c => c.id !== id);
            setCouples(newCouples);
            localStorage.setItem('wedding_invitations_data', JSON.stringify(newCouples));
            handleAddNew();
        }
    };

    const FormSection: React.FC<{title: string; children: React.ReactNode}> = ({ title, children }) => (
        <div className="bg-gray-800 p-6 rounded-lg mb-6 border border-gray-700">
            <h3 className="text-2xl font-playfair text-yellow-300 mb-4">{title}</h3>
            {children}
        </div>
    );
    
    const InputField: React.FC<{label: string; name: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; required?: boolean; placeholder?: string}> = 
        ({label, name, value, onChange, required, placeholder}) => (
        <div className="mb-4">
            <label htmlFor={name} className="block text-sm font-medium text-gray-300 mb-1">{label}</label>
            <input type="text" id={name} name={name} value={value} onChange={onChange} required={required} placeholder={placeholder}
                className="w-full bg-gray-900 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300" />
        </div>
    );


    return (
        <div className="bg-gray-900 text-white min-h-screen p-4 md:p-8 font-sans">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-playfair">Dashboard Undangan</h1>
                 <a href="/" className="text-yellow-400 hover:text-yellow-300">&larr; Kembali ke Halaman Utama</a>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <aside className="md:col-span-1 bg-gray-800 p-6 rounded-lg border border-gray-700 h-fit">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-2xl font-semibold">Daftar Undangan</h2>
                        <button onClick={handleAddNew} className="bg-yellow-400 text-gray-900 p-2 rounded-full hover:bg-yellow-300" title="Buat Undangan Baru">
                            <PlusIcon className="w-5 h-5"/>
                        </button>
                    </div>
                    <ul className="space-y-3">
                        {couples.length > 0 ? couples.map(couple => (
                            <li key={couple.id} className="bg-gray-700 p-3 rounded-lg flex justify-between items-center">
                                <div>
                                    <p className="font-bold">{couple.groom.name} & {couple.bride.name}</p>
                                    <a href={`/${couple.slug}`} target="_blank" rel="noopener noreferrer" className="text-sm text-yellow-400 hover:underline">/{couple.slug}</a>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleSelectCouple(couple)} className="text-blue-400 hover:text-blue-300 p-1"><EditIcon className="w-5 h-5"/></button>
                                    <button onClick={() => handleDelete(couple.id)} className="text-red-400 hover:text-red-300 p-1"><TrashIcon className="w-5 h-5"/></button>
                                </div>
                            </li>
                        )) : <p className="text-gray-400">Belum ada undangan. Klik tombol '+' untuk membuat.</p>}
                    </ul>
                </aside>

                <main className="md:col-span-2">
                    <form onSubmit={handleSubmit}>
                        <h2 className="text-3xl font-playfair mb-6">{isEditing ? 'Edit Undangan' : 'Buat Undangan Baru'}</h2>
                        
                        <FormSection title="Data Mempelai Pria">
                            <InputField label="Nama Panggilan" name="name" value={formData.groom.name} onChange={(e) => handleInputChange(e, 'groom')} required placeholder="cth: Aditya"/>
                            <InputField label="Nama Lengkap" name="fullName" value={formData.groom.fullName} onChange={(e) => handleInputChange(e, 'groom')} required/>
                            <InputField label="Nama Ayah" name="father" value={formData.groom.father} onChange={(e) => handleInputChange(e, 'groom')} required/>
                            <InputField label="Nama Ibu" name="mother" value={formData.groom.mother} onChange={(e) => handleInputChange(e, 'groom')} required/>
                            <InputField label="Anak Ke-" name="order" value={formData.groom.order} onChange={(e) => handleInputChange(e, 'groom')} required placeholder="cth: Putra Pertama"/>
                            <InputField label="URL Foto" name="photoUrl" value={formData.groom.photoUrl} onChange={(e) => handleInputChange(e, 'groom')} required placeholder="https://..."/>
                        </FormSection>

                        <FormSection title="Data Mempelai Wanita">
                           <InputField label="Nama Panggilan" name="name" value={formData.bride.name} onChange={(e) => handleInputChange(e, 'bride')} required placeholder="cth: Kirana"/>
                           <InputField label="Nama Lengkap" name="fullName" value={formData.bride.fullName} onChange={(e) => handleInputChange(e, 'bride')} required/>
                           <InputField label="Nama Ayah" name="father" value={formData.bride.father} onChange={(e) => handleInputChange(e, 'bride')} required/>
                           <InputField label="Nama Ibu" name="mother" value={formData.bride.mother} onChange={(e) => handleInputChange(e, 'bride')} required/>
                           <InputField label="Anak Ke-" name="order" value={formData.bride.order} onChange={(e) => handleInputChange(e, 'bride')} required placeholder="cth: Putri Kedua"/>
                           <InputField label="URL Foto" name="photoUrl" value={formData.bride.photoUrl} onChange={(e) => handleInputChange(e, 'bride')} required placeholder="https://..."/>
                        </FormSection>
                        
                         <FormSection title="Detail Acara">
                             <InputField label="Tanggal Pernikahan (untuk Countdown)" name="weddingDate" value={formData.weddingDate} onChange={(e) => handleInputChange(e)} required placeholder="YYYY-MM-DDTHH:MM:SS"/>
                             <h4 className="text-xl font-semibold mt-6 mb-2 text-yellow-200">Akad Nikah</h4>
                             <InputField label="Hari" name="day" value={formData.akad.day} onChange={(e) => handleInputChange(e, 'akad')} required placeholder="cth: Sabtu"/>
                             <InputField label="Tanggal" name="date" value={formData.akad.date} onChange={(e) => handleInputChange(e, 'akad')} required placeholder="cth: 25 Desember 2024"/>
                             <InputField label="Waktu" name="time" value={formData.akad.time} onChange={(e) => handleInputChange(e, 'akad')} required placeholder="cth: 09:00 - 10:00 WIB"/>
                             <InputField label="Alamat" name="address" value={formData.akad.address} onChange={(e) => handleInputChange(e, 'akad')} required/>
                             <InputField label="URL Google Maps" name="mapUrl" value={formData.akad.mapUrl} onChange={(e) => handleInputChange(e, 'akad')} required/>
                             
                             <h4 className="text-xl font-semibold mt-6 mb-2 text-yellow-200">Resepsi</h4>
                             <InputField label="Hari" name="day" value={formData.resepsi.day} onChange={(e) => handleInputChange(e, 'resepsi')} required placeholder="cth: Sabtu"/>
                             <InputField label="Tanggal" name="date" value={formData.resepsi.date} onChange={(e) => handleInputChange(e, 'resepsi')} required placeholder="cth: 25 Desember 2024"/>
                             <InputField label="Waktu" name="time" value={formData.resepsi.time} onChange={(e) => handleInputChange(e, 'resepsi')} required placeholder="cth: 11:00 - 14:00 WIB"/>
                             <InputField label="Alamat" name="address" value={formData.resepsi.address} onChange={(e) => handleInputChange(e, 'resepsi')} required/>
                             <InputField label="URL Google Maps" name="mapUrl" value={formData.resepsi.mapUrl} onChange={(e) => handleInputChange(e, 'resepsi')} required/>
                        </FormSection>
                        
                        <FormSection title="Galeri & Hadiah">
                            <div className="mb-4">
                                <label htmlFor="gallery" className="block text-sm font-medium text-gray-300 mb-1">URL Galeri Foto</label>
                                <textarea id="gallery" name="gallery" rows={5} value={galleryInput} onChange={(e) => setGalleryInput(e.target.value)}
                                    className="w-full bg-gray-900 border-gray-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-yellow-300 focus:border-yellow-300"
                                    placeholder="Satu URL per baris..."></textarea>
                            </div>
                            <h4 className="text-xl font-semibold mt-6 mb-2 text-yellow-200">Info Rekening Hadiah</h4>
                             <InputField label="Nama Bank" name="bank" value={formData.bankAccount.bank} onChange={(e) => handleInputChange(e, 'bankAccount')} required placeholder="cth: BCA"/>
                             <InputField label="Nomor Rekening" name="number" value={formData.bankAccount.number} onChange={(e) => handleInputChange(e, 'bankAccount')} required/>
                             <InputField label="Atas Nama" name="name" value={formData.bankAccount.name} onChange={(e) => handleInputChange(e, 'bankAccount')} required/>
                        </FormSection>

                        <div className="flex justify-end gap-4">
                            <button type="submit" className="bg-yellow-500 text-gray-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition duration-300 transform hover:scale-105">
                                {isEditing ? 'Simpan Perubahan' : 'Buat Undangan'}
                            </button>
                            {isEditing && (
                                <button type="button" onClick={() => handleDelete(formData.id)} className="bg-red-600 text-white font-bold py-3 px-8 rounded-full hover:bg-red-500 transition duration-300">
                                    Hapus
                                </button>
                            )}
                        </div>
                    </form>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
