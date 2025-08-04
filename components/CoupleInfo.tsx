
import React from 'react';
import type { Person } from '../types';

const PersonCard: React.FC<{ person: Person }> = ({ person }) => (
  <div className="flex flex-col items-center w-full md:w-1/2 p-4">
    <img src={person.photoUrl} alt={person.name} className="w-48 h-48 rounded-full object-cover border-4 border-white/50 shadow-lg mb-6"/>
    <h3 className="font-playfair text-4xl text-yellow-300">{person.name}</h3>
    <p className="text-xl mt-2">{person.fullName}</p>
    <p className="mt-4 text-lg">{person.order} dari pasangan:</p>
    <p className="font-semibold">{person.father}</p>
    <p className="font-semibold">& {person.mother}</p>
  </div>
);

const CoupleInfo: React.FC<{ bride: Person; groom: Person }> = ({ bride, groom }) => {
  return (
    <>
        <p className="text-lg mb-4 text-gray-300">"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang. Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir."</p>
        <p className="font-semibold text-xl mb-12">(QS. Ar-Rum: 21)</p>
      <div className="flex flex-col md:flex-row justify-center items-start gap-8 md:gap-16">
        <PersonCard person={groom} />
        <div className="font-playfair text-6xl text-yellow-300 self-center hidden md:block">&</div>
        <PersonCard person={bride} />
      </div>
    </>
  );
};

export default CoupleInfo;
