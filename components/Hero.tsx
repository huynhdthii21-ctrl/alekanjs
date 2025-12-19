import Link from 'next/link';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { HeroCarousel } from './HeroCarousel';

export function Hero() {
    return (
        <section className="relative bg-industrial-white pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[800px] flex items-center">
            <HeroCarousel />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
                <div className="max-w-4xl">
                    <h1 className="text-4xl md:text-6xl font-bold text-industrial-dark leading-tight mb-6">
                        Алекан — <span className="text-primary">Стандарт чистоты</span> для вашей индустрии
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
                        Современное оборудование для дезинфекции и мойки: пищепром, агрокомплекс, производство. Проектирование и поставка в Нижнем Новгороде.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary hover:bg-primary-dark transition-all rounded-lg shadow-lg hover:shadow-primary/30"
                        >
                            Получить консультацию
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </a>
                        <a
                            href="#services"
                            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-industrial-dark bg-white border border-gray-200 hover:bg-gray-50 transition-all rounded-lg"
                        >
                            Наши решения
                        </a>
                    </div>

                    <div className="mt-12 flex flex-wrap gap-6 text-sm font-medium text-gray-500">
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-primary mr-2" />
                            Гарантия качества
                        </div>
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-primary mr-2" />
                            Обслуживание 24/7
                        </div>
                        <div className="flex items-center">
                            <CheckCircle className="h-5 w-5 text-primary mr-2" />
                            Индивидуальные проекты
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
