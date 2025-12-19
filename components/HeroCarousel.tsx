
'use client';

import React, { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';

const images = [
    '/images/hero/hero-1.png',
    '/images/hero/hero-2.png',
    '/images/hero/hero-3.png',
    '/images/hero/hero-4.png',
    '/images/hero/hero-5.png',
];

export function HeroCarousel() {
    const [emblaRef] = useEmblaCarousel({ loop: true, duration: 30 }, [Autoplay({ delay: 4000, stopOnInteraction: false })]);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden">

            <div ref={emblaRef} className="h-full">
                <div className="flex h-full">
                    {images.map((src, index) => (
                        <div key={index} className="relative flex-[0_0_100%] min-w-0 h-full">
                            <Image
                                src={src}
                                alt={`Industrial Equipment ${index + 1}`}
                                fill
                                className="object-cover"
                                priority={index === 0}
                            />
                        </div>
                    ))}
                </div>
            </div>
            {/* Overlay to ensure text readability */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent z-10" />
        </div>
    );
}
