import { useTranslations } from 'next-intl';
import { ModeToggle } from "@/components/mode-toggle";

export default function Index() {
  const t = useTranslations('Index');

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 transition-colors">
      <div className="absolute top-5 right-5">
        <ModeToggle />
      </div>
      
      <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
        {t('title')}
      </h1>
      <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 text-center max-w-md">
        {t('description')}
      </p>
      <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 transition">
        {t('button')}
      </button>
    </main>
  );
}