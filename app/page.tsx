'use client';

import { useState } from 'react';
import DomeGallery from '@/components/DomeGallery';
import InteractionFlow from '@/components/InteractionFlow';

export default function Home() {
  const [showGallery, setShowGallery] = useState(false);

  const userImages = [
    '/Foto1.jpeg',
    '/Foto2.jpeg',
    '/Foto3.jpeg',
    '/Foto4.jpeg',
    '/Foto5.jpeg',
    '/Foto6.jpeg',
    '/Foto7.jpeg',
    '/Foto8.jpeg',
    '/Foto9.jpeg',
    '/Foto10.jpeg',
    '/Foto11.jpeg',
    '/Foto12.jpeg',
    '/Foto13.jpeg',
    '/Foto14.jpeg',
    '/Foto15.jpeg',
  ];

  return (
    <main className="w-screen h-screen bg-[#060010]">
      {!showGallery ? (
        <InteractionFlow onFlowComplete={() => setShowGallery(true)} />
      ) : (
        <>
          <audio src="/pretty.mp3" autoPlay loop className="hidden" />
          <DomeGallery
            images={userImages}
            fit={0.8}
            minRadius={600}
            maxVerticalRotationDeg={0}
            segments={34}
            dragDampening={2}
            grayscale={false}
            autoRotationSpeed={0.1}
          />
        </>
      )}
    </main>
  );
}
