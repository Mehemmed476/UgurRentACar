import createNextIntlPlugin from 'next-intl/plugin';

// Burada i18n dosyamızın yerini açıkça belirtiyoruz
const withNextIntl = createNextIntlPlugin('./src/i18n.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
    // Diğer ayarlar buraya gelebilir
};

export default withNextIntl(nextConfig);