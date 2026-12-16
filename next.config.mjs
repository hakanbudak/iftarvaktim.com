import nextPWA from 'next-pwa';

const withPWA = nextPWA({
  dest: 'public',
  register: true,
  skipWaiting: true,
  disable: process.env.NODE_ENV === 'development'
});

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // getStaticProps saatlik yenilemede data/diyanet dosyalarını okur; sunucu paketine dahil edilmeli
  outputFileTracingIncludes: {
    '/*': ['./data/diyanet/**/*'],
  },
};

// next-pwa webpack eklentisidir; dev Turbopack ile çalıştığı için yalnızca build'de sarılır
export default process.env.NODE_ENV === 'development' ? config : withPWA(config);
