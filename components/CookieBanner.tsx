
'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export function CookieBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            // Show after a short delay for better UX
            const timer = setTimeout(() => setIsVisible(true), 1000);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleConsent = (choice: 'accepted' | 'declined') => {
        localStorage.setItem('cookie-consent', choice);
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 md:max-w-md bg-white p-6 rounded-xl shadow-2xl border border-gray-100 z-50 animate-in slide-in-from-bottom-5 fade-in duration-500">
            <button
                onClick={() => setIsVisible(false)}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
            >
                <X size={20} />
            </button>
            <div className="mb-4">
                <h4 className="font-semibold text-industrial-dark mb-2">Мы используем cookie</h4>
                <p className="text-sm text-gray-500">
                    Мы используем файлы cookie для улучшения работы сайта. Оставаясь на сайте, вы соглашаетесь с политикой конфиденциальности.
                </p>
            </div>
            <div className="flex gap-3">
                <button
                    onClick={() => handleConsent('accepted')}
                    className="flex-1 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-dark transition-colors"
                >
                    Принять
                </button>
                <button
                    onClick={() => handleConsent('declined')}
                    className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors"
                >
                    Отклонить
                </button>
            </div>
        </div>
    );
}
