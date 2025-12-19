
import { Factory, HandPlatter, Sprout } from 'lucide-react';

const services = [
    {
        title: "Пищевая промышленность",
        description: "Комплексные системы мойки тары и инвентаря. Соответствие стандартам HACCP и СанПиН.",
        icon: HandPlatter,
    },
    {
        title: "Агрокомплексы",
        description: "Оборудование для дезинфекции транспорта, персонала и производственных зон.",
        icon: Sprout,
    },
    {
        title: "Производственные площадки",
        description: "Автоматизированные моечные линии и системы туманообразования для цехов.",
        icon: Factory,
    },
];

export function Services() {
    return (
        <section id="services" className="py-20 bg-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-industrial-dark mb-4">Отраслевые решения</h2>
                    <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                        Мы предлагаем специализированное оборудование, адаптированное под нужды вашего бизнеса.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="group p-8 bg-industrial-white rounded-xl border border-transparent hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                        >
                            <div className="w-16 h-16 bg-white rounded-lg flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform shadow-sm">
                                <service.icon size={32} />
                            </div>
                            <h3 className="text-xl font-bold text-industrial-dark mb-3">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {service.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
