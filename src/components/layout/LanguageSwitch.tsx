import { Link, useLocation } from 'react-router-dom'
import { switchLocalePath, type Locale } from '@/i18n/locale'
import { useLocale, useT } from '@/i18n/useLocale'
import { cn } from '@/lib/utils'

const LOCALES: Locale[] = ['pt', 'en']

/**
 * Seletor PT/EN. Cada opção leva à página equivalente na outra língua (mesma
 * rota, mesmo projeto, mesma âncora); a língua atual é só texto marcado.
 */
export function LanguageSwitch({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const { pathname, hash } = useLocation()
  const current = useLocale()
  const t = useT()

  return (
    <div role="group" aria-label={t.lang.label} className={cn('inline-flex items-center gap-1.5 font-mono text-[0.75rem]', className)}>
      {LOCALES.map((locale, index) => {
        const active = locale === current
        return (
          <span key={locale} className="inline-flex items-center gap-1.5">
            {index > 0 && (
              <span aria-hidden="true" className="text-text-muted">
                /
              </span>
            )}
            {active ? (
              <span aria-current="true" className="text-text">
                {t.lang[locale]}
              </span>
            ) : (
              <Link
                to={switchLocalePath(pathname, hash, locale)}
                lang={locale === 'en' ? 'en' : 'pt-BR'}
                hrefLang={locale === 'en' ? 'en' : 'pt-BR'}
                aria-label={t.lang[locale === 'en' ? 'enName' : 'ptName']}
                onClick={onNavigate}
                className="text-text-secondary transition-colors duration-[var(--dur-hover)] hover:text-text"
              >
                {t.lang[locale]}
              </Link>
            )}
          </span>
        )
      })}
    </div>
  )
}
