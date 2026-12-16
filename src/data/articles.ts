// Rehber yazılarının listesi; adres /rehber/<slug>, sayfa dosyası src/pages/rehber/<slug>.tsx
export const articles = [
    {
        slug: 'imsak-ile-sahur-farki',
        title: 'İmsak ile Sahur Arasındaki Fark Nedir? Sahur Ne Zaman Biter?',
        description: 'Sahur bir öğün, imsak ise orucun başladığı vakittir. Sahurun ne zaman bittiğini, imsak, güneş ve iftar vakitlerinin ne anlama geldiğini örnek saatlerle anlatıyoruz.',
    },
    {
        slug: 'iftar-vakti-neden-degisir',
        title: 'İftar Vakti Neden İlden İle, İlçeden İlçeye Değişir?',
        description: 'Aynı gün Iğdır ile Edirne arasında iftar vakti bir saatten fazla fark eder; aynı ilin ilçeleri arasında bile dakikalar değişir. Nedenini bugünün gerçek saatleriyle gösteriyoruz.',
    },
    {
        slug: 'vakitleri-nereden-aliyoruz',
        title: 'İftar ve Sahur Vakitlerini Nereden Alıyoruz?',
        description: 'İftarVaktim\'deki bütün vakitler Diyanet İşleri Başkanlığı\'nın ilçe bazında yayımladığı vakitlerdir. Verinin nasıl alındığını ve ne sıklıkla güncellendiğini açıklıyoruz.',
    },
    {
        slug: 'iftari-ilk-ve-son-acan-iller',
        title: 'Türkiye\'de İftarı İlk ve Son Açan İller',
        description: 'Bugün Türkiye\'de iftarı ilk hangi il açıyor, en son hangisi? 81 ilin iftar saatleri, en erkenden en geçe sıralı ve Diyanet vakitleriyle.',
    },
    {
        slug: 'imsakiye-nedir',
        title: 'İmsakiye Nedir, Nasıl Okunur?',
        description: 'İmsakiye, Ramazan boyunca imsak ve iftar vakitlerini gün gün gösteren çizelgedir. Sütunların ne anlama geldiğini ve hangi saate bakmanız gerektiğini örnekle anlatıyoruz.',
    },
] as const;
