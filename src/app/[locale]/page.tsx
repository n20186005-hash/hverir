import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VisitSummary from '@/components/VisitSummary';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import RouteSection from '@/components/RouteSection';
import Explore from '@/components/Explore';
import PhotoSpotsSection from '@/components/PhotoSpotsSection';
import HotelsSection from '@/components/HotelsSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import NearbyIndex from '@/components/NearbyIndex';
import Footer from '@/components/Footer';
import { absoluteUrl, ATTRACTION, SITE_URL, type AppLocale } from '@/lib/site';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: AppLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const attractionJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${SITE_URL}/#attraction`,
    name: ATTRACTION.name,
    alternateName: ATTRACTION.alternateNames,
    description: locale === 'zh'
      ? '赫维尔（Hverarönd / Námaskarð）位于冰岛东北米湖附近的 1 号公路旁，以沸腾泥浆池、蒸汽喷口与多彩矿物沉积著称。'
      : 'Hverir (Hverarönd / Námaskarð) is a geothermal area of bubbling mud pots, steam vents and colourful mineral deposits beside Route 1 near Lake Mývatn in northeast Iceland.',
    url: absoluteUrl(locale, '/'),
    image: `${SITE_URL}/gallery/hverir-1.jpg`,
    address: {
      '@type': 'PostalAddress',
      addressCountry: ATTRACTION.countryCode,
      addressLocality: ATTRACTION.city,
      postalCode: ATTRACTION.postalCode,
      streetAddress: ATTRACTION.address,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: ATTRACTION.latitude,
      longitude: ATTRACTION.longitude,
    },
    hasMap: ATTRACTION.mapsUrl,
    isAccessibleForFree: true,
    publicAccess: true,
    sameAs: [ATTRACTION.mapsUrl],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(attractionJsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <VisitSummary />
        <Intro />
        <section className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="font-display text-2xl sm:text-3xl">{locale === 'zh' ? '赫维尔和米湖怎么一起玩' : 'Pair Hverir with Lake Mývatn'}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">
            {locale === 'zh'
              ? '在赫维尔沿标识步道看泥浆池与蒸汽喷口，再到米湖东岸。想短停可去 Grjótagjá 看裂隙，或走 Dimmuborgir 的 570 米熔岩短环线。想登高就从 Hverfjall 北面停车场上火山口，出发前先看风势和步道状况。'
              : 'Follow the marked paths at Hverir to see the mud pots and steam vents, then head to Lake Mývatn’s east shore. See the Grjótagjá fissure or take the 570 m lava loop at Dimmuborgir for a short stop. For a climb, check the wind and trail conditions before heading up Hverfjall from its north car park.'}
          </p>
          <Link href="/nearby" className="mt-4 inline-block font-medium underline underline-offset-4">
            {locale === 'zh' ? '查看米湖周边景点与路线' : 'See nearby places and routes'}
          </Link>
        </section>
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <RouteSection />
        <Explore />
        <PhotoSpotsSection />
        <HotelsSection />
        <Gallery />
        <Reviews />
        <MapEmbed />
        <NearbyIndex locale={locale} compact />
      </main>
      <Footer />
    </>
  );
}
