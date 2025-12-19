
'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

export function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 0);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={cn(
            "fixed w-full z-50 transition-all duration-300",
            isScrolled ? "bg-white/90 backdrop-blur-sm shadow-md border-b border-industrial-gray py-2" : "bg-white/50 backdrop-blur-sm py-4 border-b border-transparent"
        )}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="text-2xl font-bold text-primary tracking-tight">
                            АЛЕКАН
                        </Link>
                    </div>

                    <nav className="hidden md:flex space-x-8">
                        {['Услуги', 'Оборудование', 'Контакты'].map((item) => (
                            <Link key={item} href={`#${item.toLowerCase()}`} className="text-industrial-dark hover:text-primary transition-colors font-medium">
                                {item}
                            </Link>
                        ))}
                    </nav>

                    <div className="md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-industrial-dark hover:text-primary p-2"
                            aria-label="Toggle menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-white border-t border-industrial-gray">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {['Услуги', 'Оборудование', 'Контакты'].map((item) => (
                            <Link
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="block px-3 py-2 text-base font-medium text-industrial-dark hover:text-primary hover:bg-industrial-gray/50 rounded-md"
                                onClick={() => setIsOpen(false)}
                            >
                                {item}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
}
