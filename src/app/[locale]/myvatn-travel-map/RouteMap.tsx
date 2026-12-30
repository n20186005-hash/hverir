import type { AppLocale } from '@/lib/site';
import { routes } from './routes';

export default function RouteMap({ locale }: { locale: AppLocale }) {
  const zh = locale === 'zh';
  const title = zh ? '米湖与胡萨维克五线示意图' : 'Five routes around Mývatn and Húsavík';
  const pins = [[245,242],[144,232],[79,143],[258,300],[247,345],[167,375],[122,83],[92,65],[78,30]];
  const paths = [
    'M245 242 Q195 207 144 232 L79 143',
    'M258 300 L247 345 L167 375',
    'M144 232 Q59 342 167 375 Q224 384 247 345',
    'M122 83 L92 65 L78 30',
    'M167 375 Q39 354 79 143 L122 83'
  ];
  return (
    <svg viewBox="0 0 340 510" role="img" aria-label={title} className="w-full rounded-2xl" xmlns="http://www.w3.org/2000/svg">
      <title>{title}</title>
      <rect width="340" height="510" fill="#fbf7ed"/>
      <path fill="#c3e2ea" d="M0 0H109Q51 25 75 60T0 117Z M150 245Q190 266 235 251L230 300L214 307Q246 374 161 358Q119 333 139 310L125 284Z"/>
      <g fill="#263f48" fontSize="13" fontWeight="600">
        <text x="160" y="56">Húsavík</text>
        <text x="100" y="153">Aðaldalur</text>
        <text x="163" y="300">Mývatn</text>
        <text x="230" y="218">Reykjahlíð</text>
        <text x="288" y="31">↑ N</text>
      </g>
      {paths.map((d, i) => <path key={d} d={d} fill="none" stroke={routes[i].color} strokeWidth="4" strokeDasharray="8 4" strokeLinecap="round"/>)}
      {pins.map(([x,y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r="12" fill="#203539" stroke="white" strokeWidth="2"/>
          <text textAnchor="middle" y="5" fill="white" fontSize="14">{i+1}</text>
        </g>
      ))}
      {routes.map(({color, name}, i) => (
        <g key={color} transform={`translate(${15 + (i%2)*163} ${420 + Math.floor(i/2)*31})`}>
          <path d="M0 0H28" stroke={color} strokeWidth="4" strokeDasharray="7 3"/>
          <text x="34" y="5" fill={color} fontSize="14" fontWeight="bold">{i+1} {name[locale]}</text>
        </g>
      ))}
      <text x="178" y="487" fontSize="13" fill="#263f48">{zh ? '示意图 · 非等比例' : 'Not to scale'}</text>
    </svg>
  );
}
