import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import LanguageToggle from '@/components/LanguageToggle';
import RouteMap from './RouteMap';
import { routes, stops } from './routes';
import { Link } from '@/i18n/navigation';

import { absoluteUrl, languageAlternates, type AppLocale } from '@/lib/site';

const copy = {
  en: {
    title: 'Mývatn travel map | Five routes from Reykjahlíð',
    heading: 'Mývatn by car · Five routes from Reykjahlíð',
    description: 'Choose a Mývatn drive by time, with a five-colour map, short lake walks, museum stops and a family day in Húsavík.',
    intro: 'Coming from Hverir? Take Route 1 west to Reykjahlíð before starting the clock. Have half a day? Pick the east shore for woodland and lava or circle west for lake photos. For local history, pair the bird collection with a turf house. Save Húsavík for a family outing or take the country roads through Aðaldalur.',
    key: 'Choose one route. Numbers match the stops below. The map shows their order, with Húsavík enlarged. Use a road map to navigate.',
    timing: 'Start and finish in Reykjahlíð. Totals include a break and the return. Each leg starts at the previous stop or the village. Allowances assume clear summer roads, with time to park. Add a buffer in poor weather.',
    tips: 'Before you leave',
    notes: [
      'Start the outdoor routes early in summer. In winter prioritise daylight and cut a stop if paths are icy. Stay outside geothermal hazard zones and never cross barriers.',
      'Check the road map and seasonal openings before departure. Save directions, tickets, insurance and passport details offline. Check entry requirements for your passport.',
      'Bring a payment card with a PIN, a backup and a European plug adapter. Check roaming coverage. Use designated parking, pay posted fees and keep valuables out of sight. Tips are optional.',
      'In an emergency call 112. At GeoSea, children aged 2–8 must wear armbands and need constant supervision. Read the full rules before booking.'
    ],
    faq: [
      ['Can I do this without a car?', 'Strætó 56 stops at Reykjahlíð. Check your return date and arrange onward transport separately. The bus does not connect all fifteen stops.'],
      ['What fits into two hours?', 'Drive to Dimmuborgir for one short signed walk and return directly. Leave the south shore of Mývatn for another day.'],
      ['Can we visit without buying tickets?', 'Take the ecology route independently. No museum or bath ticket is needed. Parking charges can still apply.'],
      ['What if the wind picks up with children?', 'If roads are safe, stay longer at the whale museum and skip the baths. If travel warnings affect your route, postpone the drive.']
    ]
  },
  zh: {
    title: '米湖自驾地图｜从雷恰利兹出发的五条北冰岛路线',
    heading: '米湖自驾地图 · 从雷恰利兹出发的五条路线',
    description: '用五色地图选米湖半日或一日行程，查看各站车程、湖畔短步道、博物馆开放信息和胡萨维克亲子安排。',
    intro: '从 Hverir 出发，先沿 1 号公路向西到雷恰利兹，再开始计算行程时间。只有半天，想看林地和熔岩就走东岸，想拍湖景可从西岸绕行。对地方史感兴趣，可把鸟类馆与草皮屋排在一起。去胡萨维克可单排亲子日，也可走穿过 Aðaldalur 山谷的乡间公路。',
    key: '一次选一条线。圆点编号对应下方站名，胡萨维克局部放大。图示仅供看顺序，导航请用公路地图。',
    timing: '均从雷恰利兹村出发并返回。总时长含休息和返程，各段从上一站起算，第一段从村内起算。按夏季道路畅通估算，含停车余量，天气不佳时另留时间。',
    tips: '出发前准备',
    notes: [
      '夏天早些出发走户外线。冬天优先利用白昼，路面结冰就减站。远离地热危险区，切勿跨越围栏。',
      '出发前查路况和季节开放日。离线保存路线、门票、保险及护照资料，按所持护照核对入境要求。',
      '带有密码的支付卡、备用卡和欧规插头转换器，确认漫游覆盖。在指定位置停车并按标牌付费，贵重物品收好。小费随意。',
      '紧急情况拨 112。GeoSea 要求 2–8 岁儿童佩戴浮臂圈，成人须持续看护，订票前请读完整规定。'
    ],
    faq: [
      ['不租车能走完全程吗？', 'Strætó 56 路停靠雷恰利兹。先查返程当天班次，再另约接驳。公交无法串起全部 15 站次。'],
      ['只有两小时怎么选？', '开车去黑暗城堡熔岩区，走一条有标识的短线后直接回村，把米湖南岸留到下次。'],
      ['能不买门票自助游吗？', '选生态线，无需购买博物馆或浴场门票。停车仍可能收费。'],
      ['带孩子遇上大风怎么办？', '道路安全时可多留些时间看鲸鱼馆，取消泡浴。若沿途有影响出行的警报，推迟驾车。']
    ]
  }
};

const sources = [
  ['Strætó 56', 'Strætó 56 路', 'https://www.straeto.is/en/route-planner/routes/56'],
  ['Road conditions', '公路实时路况', 'https://umferdin.is/en'],
  ['SafeTravel', '出行警报', 'https://safetravel.is/'],
  ['Lake district map', '湖区地图', 'https://www.visitmyvatn.is/static/files/map2022.pdf'],
  ['Bird museum', '鸟类馆', 'https://www.fuglasafn.is/?lang=en'],
  ['Turf house', '草皮屋', 'https://www.husmus.is/en/grenjadarstadur'],
  ['Whale museum', '鲸鱼馆', 'https://www.hvalasafn.is/en/'],
  ['GeoSea rules', '浴场规定', 'https://www.geosea.is/terms-and-conditions'],
  ['GeoSea reservations', '浴场官方预订', 'https://www.geosea.is/']
];

type Props = { params: Promise<{ locale: AppLocale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = copy[locale];
  if (!t) notFound();
  return {
    title: t.title,
    description: t.description,
    alternates: { canonical: absoluteUrl(locale, '/myvatn-travel-map'), languages: languageAlternates('/myvatn-travel-map') },
    openGraph: { title: t.title, description: t.description, url: absoluteUrl(locale, '/myvatn-travel-map'), images: [] },
    twitter: { card: 'summary', title: t.title, description: t.description, images: [] },
    robots: { index: true, follow: true },
  };
}

export default async function MyvatnTravelMap({ params }: Props) {
  const { locale } = await params;
  const t = copy[locale];
  if (!t) notFound();
  setRequestLocale(locale);

  const zh = locale === 'zh';
  const min = zh ? '分钟' : ' min';
  return (
    <>
      <main>
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 pt-6 sm:px-6">
          <Link className="underline" href="/">{locale === 'zh' ? '首页' : 'Home'}</Link>
          <LanguageToggle />
        </nav>
        <article className="mx-auto max-w-5xl space-y-8 px-4 py-10 leading-relaxed [overflow-wrap:anywhere]">
          <Link className="underline" href="/nearby">{zh ? '查看周边景点' : 'Browse nearby places'}</Link>
          <div className="grid items-center gap-8 md:grid-cols-[1fr_340px]">
            <header className="space-y-5">
              <h1 className="font-display text-4xl">{t.heading}</h1>
              <p>{t.intro}</p>
              <nav className="flex flex-wrap gap-3">
                {routes.map(({name, color}, i) => (
                  <a key={color} href={`#route-${i+1}`} style={{backgroundColor:color}} className="rounded-lg px-4 py-3 font-semibold text-white">{i+1} {name[locale]}</a>
                ))}
              </nav>
              <p>{t.timing}</p>
            </header>
            <figure className="mx-auto w-full max-w-sm">
              <RouteMap locale={locale}/>
              <figcaption className="mt-2 text-sm">{t.key}</figcaption>
            </figure>
          </div>
          {routes.map(({color, name, hours, tip, ids, legs}, i) => (
            <section id={`route-${i+1}`} key={color} className="space-y-4 border-t-4 pt-4" style={{borderColor:color}}>
              <h2 className="font-display text-2xl">{i+1} {name[locale]} · {hours}{zh ? '小时' : ' hours'}</h2>
              <p>{tip[locale]}</p>
              <ol className="grid gap-4 sm:grid-cols-3">
                {ids.map((id,j) => {
                  const stop = stops[id];
                  const walk = i === 3 && j === 1;
                  return (
                    <li key={id} className="space-y-2 rounded-xl border p-4" style={{borderColor:'var(--border-color)'}}>
                      <Link className="font-semibold underline" href={{pathname:'/nearby/[slug]',params:{slug:stop.slug}}}>
                        {id+1} · {zh ? `${stop.zh}（${stop.name}）` : stop.name}
                      </Link>
                      <p className="text-sm">{walk ? (zh ? '步行 ' : 'Walk ') : (zh ? '车程 ' : 'Drive ')}{legs[j]}{min} · {zh ? '停留 ' : 'Visit '}{stop.time}{min}</p>
                      <p>{stop.note[locale]}</p>
                    </li>
                  );
                })}
              </ol>
              {i === 1 && (
                <aside className="space-y-3 rounded-xl border p-4" style={{borderColor:'var(--border-color)'}}>
                  <h3 className="text-xl font-semibold">{zh ? '从阿克雷里出发，不想自驾？' : 'Starting in Akureyri without a car?'}</h3>
                  <p>{zh ? '上面的米湖步道可免费自助游，停车可能收费。另有阿克雷里酒店往返的付费一日团，停靠黑暗城堡、假火山口群、Grjótagjá 和 Námafjall 的 Hverir。与上方行程不同，先核接送范围，别默认含浴场门票。只走开放步道，远离地热危险区。' : 'You can walk the lake trails above for free. Parking may cost extra. A separate guided day trip with return hotel transport from Akureyri visits Dimmuborgir, Skútustaðagígar, Grjótagjá and Hverir at Námafjall. Check pickup coverage and any bath admission separately. Stay on open paths outside geothermal danger zones.'}</p>
                  <a className="flex min-h-[64px] w-full items-center justify-center rounded-lg bg-[#074737] px-4 py-3 text-center font-bold text-white focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-amber-500" rel="sponsored noopener" href="https://www.viator.com/en-SG/tours/Akureyri/Full-day-Lake-Myvatn-Classic-tour/d4341-211155P2?pid=P00339361&amp;mcid=42383&amp;medium=link&amp;campaign=hverir-com">
                    {zh ? '在 Viator 查看米湖一日团（英文）' : 'Check the Mývatn day tour on Viator'}
                  </a>
                  <p className="text-sm">{zh ? '通过此推广链接预订，本站可能获得佣金。Viator 可记录引荐信息。' : 'We may earn a commission if you book through this link. Viator may record the referral. '}
                    <a className="underline" href="https://www.viator.com/support/privacyPolicy">{zh ? 'Viator 隐私声明' : 'Viator privacy statement'}</a>
                    {' · '}<Link className="underline" href="/privacy-policy">{zh ? '本站隐私政策' : 'Site privacy policy'}</Link>
                  </p>
                </aside>
              )}
            </section>
          ))}
          <section className="space-y-4">
            <h2 className="font-display text-2xl">{t.tips}</h2>
            <ul className="list-disc space-y-2 pl-5">{t.notes.map(note => <li key={note}>{note}</li>)}</ul>
            <div className="flex flex-wrap gap-4">
              {sources.map(([en,cn,url]) => <a className="underline" key={url} href={url}>{zh ? cn : en}</a>)}
            </div>
          </section>
          <section className="space-y-4">
            <h2 className="font-display text-2xl">{zh ? '常见问题' : 'Frequently asked questions'}</h2>
            {t.faq.map(([q,a]) => <details key={q}><summary className="cursor-pointer font-semibold">{q}</summary><p className="pt-2">{a}</p></details>)}
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
