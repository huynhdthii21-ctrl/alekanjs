
'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Send, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { submitContactForm, type FormState } from '@/app/actions';

const initialState: FormState = {
    status: 'idle',
    message: '',
};

function SubmitButton({ agreed }: { agreed: boolean }) {
    const { pending } = useFormStatus();

    return (
        <button
            type="submit"
            disabled={!agreed || pending}
            className={cn(
                "w-full flex items-center justify-center py-4 px-8 rounded-lg text-white font-semibold transition-all shadow-md",
                agreed && !pending
                    ? "bg-primary hover:bg-primary-dark hover:shadow-lg"
                    : "bg-gray-300 cursor-not-allowed",
                // We keep the logic simple here: disabled style if not agreed or pending
            )}
        >
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Отправка...
                </>
            ) : (
                <>
                    Отправить заявку
                    <Send className="ml-2 h-4 w-4" />
                </>
            )}
        </button>
    );
}

export function ContactForm() {
    const [agreed, setAgreed] = useState(false);
    const [state, formAction] = useActionState(submitContactForm, initialState);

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

                        {state.status === 'success' ? (
                            <div className="bg-green-50 text-green-800 p-6 rounded-lg text-center animate-in fade-in zoom-in duration-300">
                                <h4 className="text-xl font-semibold mb-2">Спасибо!</h4>
                                <p>{state.message}</p>
                                <button
                                    onClick={() => window.location.reload()}
                                    className="mt-4 text-sm text-green-700 underline hover:text-green-900"
                                >
                                    Отправить еще одну заявку
                                </button>
                            </div>
                        ) : (
                            <form action={formAction} className="space-y-5">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-medium text-gray-700">Имя</label>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                            placeholder="Иван Иванов"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-medium text-gray-700">Телефон</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            name="phone"
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                            placeholder="+7 (___) ___-__-__"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="company" className="text-sm font-medium text-gray-700">Компания</label>
                                    <input
                                        type="text"
                                        id="company"
                                        name="company"
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                        placeholder="ООО «Пример»"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-medium text-gray-700">Сообщение</label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary/50 focus:border-primary outline-none transition-all"
                                        placeholder="Опишите вашу задачу..."
                                    />
                                </div>

                                {state.status === 'error' && (
                                    <div className="text-red-600 text-sm bg-red-50 p-3 rounded">
                                        {state.message}
                                    </div>
                                )}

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

                                <SubmitButton agreed={agreed} />
                            </form>
                        )}
                    </div>

                </div>
            </div>
        </section>
    );
}
