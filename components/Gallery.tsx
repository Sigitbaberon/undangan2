
import React from 'react';

interface GalleryProps {
  photos: string[];
}

const Gallery: React.FC<GalleryProps> = ({ photos }) => {
  return (
    <>
      <h2 className="font-playfair text-5xl md:text-6xl text-white mb-12">Momen Bahagia Kami</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {photos.map((photo, index) => (
          <div key={index} className="overflow-hidden rounded-lg shadow-lg aspect-w-1 aspect-h-1">
            <img 
              src={photo} 
              alt={`Gallery photo ${index + 1}`} 
              className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500 ease-in-out"
            />
          </div>
        ))}
      </div>
    </>
  );
};

export default Gallery;
