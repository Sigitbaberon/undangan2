export interface Person {
  name: string;
  fullName: string;
  father: string;
  mother: string;
  order: string;
  photoUrl: string;
}

export interface EventInfo {
  name: string;
  date: string;
  day: string;
  time: string;
  address: string;
  mapUrl: string;
}

export interface CoupleData {
  id: string; // Unique identifier for storage
  slug: string; // URL-friendly identifier
  groom: Person;
  bride: Person;
  weddingDate: string;
  akad: EventInfo;
  resepsi: EventInfo;
  galleryPhotos: string[];
  loveStory?: string;
  bankAccount: {
    bank: string;
    number: string;
    name: string;
  };
}

export interface GuestWish {
  name: string;
  message: string;
  timestamp: Date;
}
