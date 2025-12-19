
import Link from 'next/link';

export function Footer() {
    return (
        <footer className="bg-industrial-dark border-t border-gray-800 text-gray-400 py-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">

                    <div>
                        <h3 className="text-white text-lg font-bold mb-2">ООО «Алекан»</h3>
                        <p className="text-sm">ИНН 5260178771</p>
                        <p className="text-sm mt-1">г. Нижний Новгород</p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Политика конфиденциальности
                        </Link>
                        <a href="#" className="hover:text-white transition-colors">
                            Правовая информация
                        </a>
                    </div>

                    <div className="text-xs text-gray-600">
                        © {new Date().getFullYear()} Алекан. Все права защищены.
                    </div>
                </div>
            </div>
        </footer>
    );
}
