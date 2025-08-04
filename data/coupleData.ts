
import { CoupleData } from '../types';

export const coupleData: CoupleData = {
  id: '',
  slug: '',
  groom: {
    name: "Aditya",
    fullName: "Aditya Pratama",
    father: "Bapak H. Soleh",
    mother: "Ibu Hj. Aminah",
    order: "Putra Pertama",
    photoUrl: "https://picsum.photos/id/1005/400/400",
  },
  bride: {
    name: "Kirana",
    fullName: "Kirana Dewi Lestari",
    father: "Bapak Drs. Budiman",
    mother: "Ibu Dra. Susanti",
    order: "Putri Kedua",
    photoUrl: "https://picsum.photos/id/1011/400/400",
  },
  weddingDate: "2024-12-25T09:00:00",
  akad: {
    name: "Akad Nikah",
    day: "Sabtu",
    date: "25 Desember 2024",
    time: "09:00 - 10:00 WIB",
    address: "Masjid Agung Al-Azhar, Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan",
    mapUrl: "https://maps.app.goo.gl/uK9vsaAqx6y15d9y7",
  },
  resepsi: {
    name: "Resepsi Pernikahan",
    day: "Sabtu",
    date: "25 Desember 2024",
    time: "11:00 - 14:00 WIB",
    address: "Gedung Balai Kartini, Jl. Jenderal Gatot Subroto, Jakarta Selatan",
    mapUrl: "https://maps.app.goo.gl/3K8y4Xf2Y5E8Z8uE6",
  },
  galleryPhotos: [
    "https://picsum.photos/id/10/800/600",
    "https://picsum.photos/id/20/800/600",
    "https://picsum.photos/id/30/800/600",
    "https://picsum.photos/id/40/800/600",
    "https://picsum.photos/id/50/800/600",
    "https://picsum.photos/id/60/800/600",
  ],
  bankAccount: {
    bank: "BCA",
    number: "1234567890",
    name: "Aditya Pratama",
  },
};
