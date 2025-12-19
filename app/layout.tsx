import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin", "cyrillic"], variable: "--font-inter" });

export const metadata = {
  title: "Алекан | Промышленная дезинфекция и мойка",
  description: "Оборудование для дезинфекции и мойки для пищевой промышленности, агрокомплексов и производственных площадок. Проектирование и поставка в Нижнем Новгороде.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className={cn(inter.variable, "font-sans antialiased text-industrial-text bg-white")}>
        {children}
      </body>
    </html>
  );
}
