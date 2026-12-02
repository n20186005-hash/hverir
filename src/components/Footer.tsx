import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

import { PARKING } from '@/lib/site';

export default function Footer({ showDisclaimer = true }: { showDisclaimer?: boolean }) {
  const t = useTranslations('footer');

  return (
    <footer
      className="py-12 px-4 sm:px-6"
      style={{ background: 'var(--bg-tertiary)', borderTop: '1px solid var(--border-color)' }}
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start gap-8 mb-8">
          <div className="max-w-md">
            <h3 className="font-display text-lg font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
              {t('logo')}
            </h3>
            <p className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>
              {t('officialResourcesTitle')}
            </p>
            <div className="flex flex-col gap-2">
              <a href={PARKING.operatorUrl} target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.parking')}
              </a>
              <a href="https://www.visiticeland.com" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.inspired')}
              </a>
              <a href="https://www.ust.is/english" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.ust')}
              </a>
              <a href="https://www.northiceland.is" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.northIceland')}
              </a>
              <a href="https://www.visitmyvatn.is" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.visitMyvatn')}
              </a>
              <a href="https://www.lmi.is/en/" target="_blank" rel="noopener noreferrer" className="hover:underline text-sm" style={{ color: 'var(--accent)' }}>
                {t('officialLinks.lmi')}
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-sm mt-4 sm:mt-0">
            <div className="flex flex-col gap-2">
              <p className="text-xs uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                {t('exploreTitle')}
              </p>
              <Link href="/parking" style={{ color: 'var(--accent)' }} className="hover:underline">
                {t('exploreParking')}
              </Link>
              <Link href="/namafjall-hike" style={{ color: 'var(--accent)' }} className="hover:underline">
                {t('exploreHike')}
              </Link>
            </div>
            <div className="flex flex-wrap gap-4">
            <Link href="/privacy-policy" style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('privacy')}
            </Link>
            <Link href="/terms-of-service" style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('terms')}
            </Link>
            <Link href="/cookie-settings" style={{ color: 'var(--text-secondary)' }} className="hover:underline">
              {t('cookies')}
            </Link>
            </div>
          </div>
        </div>

        <div
          className="pt-6 text-center text-sm space-y-4"
          style={{ borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}
        >
          <p>{t('rights')}</p>
          {showDisclaimer && <p className="text-xs max-w-3xl mx-auto leading-relaxed">{t('disclaimer')}</p>}
        </div>
      </div>
    </footer>
  );
}
