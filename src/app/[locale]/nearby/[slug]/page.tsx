import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { ReactNode } from 'react';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import { Link } from '@/i18n/navigation';
import { AREA_NAMES, NEARBY_SOURCE_DATE, NEARBY_TEXT, getNearbyPlace, nearbyMap, nearbyPlaces, relatedPlaces, type Photo } from '@/lib/nearby';
import { arrivalCopy } from '@/lib/nearby-arrival';
import { practicalInfo, publishedDetails } from '@/lib/nearby-practical';
import { visitGuides } from '@/lib/nearby-guides';
import { absoluteUrl, languageAlternates, type AppLocale } from '@/lib/site';

type Props = { params: Promise<{ locale: AppLocale; slug: string }> };

export function generateStaticParams() {
  return nearbyPlaces.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = getNearbyPlace(slug);
  if (!place?.[locale]) notFound();
  const copy = place[locale];
  const title = visitGuides[slug]?.[locale].title ?? copy.title;
  const path = `/nearby/${slug}`;
  const images = place.photos?.slice(0, 1).map((photo) => ({ url: photo.src, alt: photo.alt?.[locale] ?? title })) ?? [];
  return {
    title: `${title} | Hverir`,
    description: copy.description,
    alternates: { canonical: absoluteUrl(locale, path), languages: languageAlternates(path) },
    openGraph: { title, description: copy.description, url: absoluteUrl(locale, path), type: 'article', images },
    twitter: { card: images.length ? 'summary_large_image' : 'summary', title, description: copy.description, images },
    robots: { index: true, follow: true },
  };
}

function GuideSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="border-t py-6" style={{ borderColor: 'var(--border-color)' }}>
      <h2 className="font-display text-2xl">{heading}</h2>
      <div className="mt-2 leading-relaxed">{children}</div>
    </section>
  );
}

function AttractionPhoto({ photo, locale, title }: { photo: Photo; locale: AppLocale; title: string }) {
  return (
    <figure className="mt-4">
      <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt?.[locale] ?? title} className="max-h-[32rem] h-auto w-full rounded-lg object-contain" />
      <figcaption className="mt-1 text-sm">
        {locale === 'zh' ? '照片来源' : 'Photo source'} · <a className="underline" href={photo.source}>{photo.author}</a>
        {photo.license && photo.licenseUrl && <> · <a className="underline" href={photo.licenseUrl}>{photo.license}</a></>}
      </figcaption>
    </figure>
  );
}

export default async function NearbyAttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  const place = getNearbyPlace(slug);
  if (!place?.[locale]) notFound();
  setRequestLocale(locale);
  const content = place[locale];
  const labels = NEARBY_TEXT[locale];
  const zh = locale === 'zh';
  const title = visitGuides[slug]?.[locale].title ?? content.title;
  const map = nearbyMap(place);
  const related = relatedPlaces(place);
  const guide = visitGuides[slug];
  const visit = guide?.[locale];
  const basics = practicalInfo[slug]?.[locale];
  const published = publishedDetails[slug];
  const hours = published?.[locale]?.hours ?? visit?.access;
  const price = published?.[locale]?.price ?? visit?.fees;
  const location = basics?.start ?? visit?.facts?.[0] ?? place.mapRegion;
  const reviewsLabel = zh ? 'Google 地图评分与评价' : 'Google Maps ratings and reviews';
  const mapLabel = zh ? `在 Google 地图搜索 ${title}` : `Find ${title} in Google Maps`;
  const faq = visit ? (place.area === 'south' ? visit.faq : [content.faq, ...visit.faq]) : [content.faq];

  return (
    <>
      <main className="mx-auto max-w-3xl px-4 pb-12 sm:px-6">
        <nav className="flex flex-wrap items-center gap-4 py-6">
          <Link className="underline" href="/">{labels.home}</Link>
          <Link className="underline" href="/nearby">{labels.title}</Link>
          <LanguageToggle />
        </nav>
        <header className="pb-7">
          <p>{AREA_NAMES[place.area][locale]}</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-3 text-lg">{content.description}</p>
          {visit && <p className="mt-3 text-sm">{visit.access}</p>}
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <li><a href={map} className="underline underline-offset-4">{mapLabel}</a></li>
            <li><a href={map} className="underline underline-offset-4">{reviewsLabel}</a></li>
          </ul>
        </header>
        {arrivalCopy[slug] && (
          <GuideSection heading={zh ? '探索景点' : 'Explore the site'}>
            <p>{arrivalCopy[slug][locale]}</p>
          </GuideSection>
        )}
        {basics && (
          <>
            <GuideSection heading={zh ? '游览建议' : 'Visit tips'}><p>{basics.tip}</p></GuideSection>
            <GuideSection heading={zh ? '景区特色' : 'Highlights'}>
              <p>{basics.kind} · {basics.terrain}</p>
              {visit?.facts && <ul className="mt-3 list-disc space-y-1 pl-5">{visit.facts.slice(1).map((fact) => <li key={fact}>{fact}</li>)}</ul>}
            </GuideSection>
          </>
        )}
        <GuideSection heading={zh ? `关于${title}` : `About ${title}`}>
          {place.manager && (
            <p><strong>{zh ? '管理与保护' : 'Management and conservation'}</strong> · {place.manager[locale]} <a className="underline" href={place.manager.source}>{zh ? '管理与保护资料' : 'Management and conservation information'}</a></p>
          )}
          <p className={place.manager ? 'mt-3' : undefined}>{content.history}</p>
        </GuideSection>
        {basics && (
          <GuideSection heading={zh ? '基础信息' : 'Visitor information'}>
            <dl className="grid gap-3">
              {[
                [zh ? '景点名称' : 'Name', title],
                [zh ? '所属地区' : 'Region', AREA_NAMES[place.area][locale]],
                [zh ? '景点类型' : 'Type', basics.kind],
                [zh ? '地址或游览起点' : 'Address or starting point', basics.start],
                [zh ? '步行距离与游览方式' : 'Distance and visit format', basics.distance],
                [zh ? '路面与参观条件' : 'Terrain and access', basics.terrain],
              ].map(([label, value]) => (
                <div key={label} className="grid gap-1 rounded-lg px-4 py-2 sm:grid-cols-[10rem_minmax(0,1fr)]" style={{ background: 'var(--bg-secondary)' }}>
                  <dt className="font-semibold">{label}</dt><dd>{value}</dd>
                </div>
              ))}
            </dl>
          </GuideSection>
        )}
        {hours && (
          <GuideSection heading={zh ? '开放时间与通行' : 'Opening hours and access'}>
            <p>{hours}</p>
            {published?.hoursUrl && <a className="mt-2 inline-block underline" href={published.hoursUrl}>{zh ? '查看开放日历' : 'View the published opening hours'}</a>}
          </GuideSection>
        )}
        {price && (
          <GuideSection heading={zh ? '门票与停车费用' : 'Tickets and parking charges'}>
            <p>{price}</p>
            {published?.priceUrl && <a className="mt-2 inline-block underline" href={published.priceUrl}>{zh ? '查看票价与预约' : 'See tickets and booking'}</a>}
          </GuideSection>
        )}
        <GuideSection heading={zh ? '交通方式与补给' : 'Getting there and visitor services'}>
          {content.walk && <p>{content.walk}</p>}
          {visit && <p className={content.walk ? 'mt-3' : undefined}>{visit.services}</p>}
        </GuideSection>
        <GuideSection heading={zh ? '发现魅力' : 'What to look for'}>
          <p>{content.highlights}</p>
          {place.photos?.[0] && <AttractionPhoto photo={place.photos[0]} locale={locale} title={title} />}
        </GuideSection>
        {visit && (
          <>
            <GuideSection heading={zh ? '游览路线' : 'Suggested route'}>
              <ol className="list-decimal space-y-2 pl-5">
                {visit.route.map((step) => <li key={step}>{step}</li>)}
              </ol>
            </GuideSection>
            <GuideSection heading={zh ? '游览须知' : 'Access and safety'}>
              <p>{visit.notes}</p>
            </GuideSection>
          </>
        )}
        <GuideSection heading={zh ? '拍照机位' : 'Photo spots'}>
          <p>{content.photo}</p>
          {place.photos?.slice(1).map((photo) => (
            <AttractionPhoto key={photo.src} photo={photo} locale={locale} title={title} />
          ))}
        </GuideSection>
        {visit && <GuideSection heading={zh ? '住宿建议' : 'Where to stay'}><p>{visit.stay}</p></GuideSection>}
        <GuideSection heading={zh ? '游客评价' : 'Visitor reviews'}>
          <a href={map} className="underline">{reviewsLabel}</a>
        </GuideSection>
        <GuideSection heading={labels.faq}>
          <dl className="space-y-3">
            {faq.map(([question, answer]) => (
              <div key={question}>
                <dt className="font-semibold">{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
        </GuideSection>
        {visit && (
          <GuideSection heading={zh ? '交通指南与地图' : 'Directions and map'}>
            <p>{location}</p>
            <a className="mt-2 inline-block underline" href={map}>{mapLabel}</a>
          </GuideSection>
        )}
        <GuideSection heading={labels.sources}>
          <p className="mb-2 text-sm"><time dateTime={guide ? '2026-12-02' : NEARBY_SOURCE_DATE}>{guide ? (locale === 'zh' ? '资料查阅于 2026 年 12 月 2 日' : 'Sources consulted December 2, 2026') : labels.sourceDate}</time></p>
          <ul className="space-y-2">
            <li><a className="underline" href={place.source}>{place.name} · {labels.sources}</a></li>
            {guide?.source && guide.source !== place.source && (
              <li><a className="underline" href={guide.source}>{locale === 'zh' ? '步道与通行信息' : 'Trail and access information'}</a></li>
            )}
            <li><a className="underline" href={map}>{labels.map}</a></li>
          </ul>
        </GuideSection>
        {related.length > 0 && (
          <GuideSection heading={labels.related}>
            <ul className="space-y-2">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link className="underline" href={{ pathname: '/nearby/[slug]', params: { slug: item.slug } }}>{item[locale].title}</Link>
                </li>
              ))}
            </ul>
          </GuideSection>
        )}
      </main>
      <Footer showDisclaimer={false} />
    </>
  );
}
