
'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function ContactForm() {
    const [agreed, setAgreed] = useState(false);
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!agreed) return;

        setStatus('submitting');
        // Simulate API call
        setTimeout(() => {
            setStatus('success');
            // Reset after a delay
            setTimeout(() => setStatus('idle'), 3000);
        }, 1000);
    };

    return (
        <section id="contact" className="py-20 bg-industrial-dark text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-6">Готовы обсудить проект?</h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Оставьте заявку, и наши инженеры свяжутся с вами для уточнения деталей и подготовки коммерческого предложения.
                        </p>

                        <div className="space-y-4">
                            <div className="flex flex-col">
                                <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Телефон</span>
                                <a href="tel:+78310000000" className="text-2xl font-semibold hover:text-primary transition-colors">+7 (831) 000-00-00</a>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm text-gray-500 uppercase tracking-wider mb-1">Email</span>
                                <a href="mailto:info@alekan.ru" className="text-xl font-medium hover:text-primary transition-colors">info@alekan.ru</a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-2xl shadow-xl text-industrial-text">
                        <h3 className="text-2xl font-bold mb-6 text-industrial-dark">Форма заявки</h3>
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-medium text-gray-700">Имя</label>
                                    <input type="text" id="name" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Иван Иванов" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="phone" className="text-sm font-medium text-gray-700">Телефон</label>
                                    <input type="tel" id="phone" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="+7 (___) ___-__-__" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="company" className="text-sm font-medium text-gray-700">Компания</label>
                                <input type="text" id="company" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="ООО «Пример»" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Сообщение</label>
                                <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all" placeholder="Опишите вашу задачу..." />
                            </div>

                            <div className="flex items-start gap-3 pt-2">
                                <div className="flex items-center h-5">
                                    <input
                                        id="privacy"
                                        type="checkbox"
                                        checked={agreed}
                                        onChange={(e) => setAgreed(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                </div>
                                <label htmlFor="privacy" className="text-xs text-gray-500">
                                    Я согласен на <Link href="/privacy" className="text-primary hover:underline">обработку персональных данных</Link> в соответствии с Политикой конфиденциальности.
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={!agreed || status === 'submitting'}
                                className={cn(
                                    "w-full flex items-center justify-center py-4 px-8 rounded-lg text-white font-semibold transition-all shadow-md",
                                    agreed
                                        ? "bg-primary hover:bg-primary-dark hover:shadow-lg"
                                        : "bg-gray-300 cursor-not-allowed",
                                    status === 'success' && "bg-green-600 hover:bg-green-700"
                                )}
                            >
                                {status === 'submitting' ? 'Отправка...' : status === 'success' ? 'Отправлено!' : 'Отправить заявку'}
                                {status === 'idle' && <Send className="ml-2 h-4 w-4" />}
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
