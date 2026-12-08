import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { localeFromPath, localizePath, type Locale } from '@/i18n/locale'
import { ui } from '@/i18n/ui'

/** Língua atual, derivada da rota (`/en/...` é inglês; o resto é português). */
export function useLocale(): Locale {
  return localeFromPath(useLocation().pathname)
}

/** Monta um caminho interno na língua atual a partir do caminho canônico (PT). */
export function useLocalePath() {
  const locale = useLocale()
  return (path: string) => localizePath(path, locale)
}

/** Textos de interface da língua atual. */
export function useT() {
  return ui[useLocale()]
}

const DEFAULT_DESCRIPTION_SELECTOR = 'meta[name="description"]'

/** Título da aba e meta description da página, na língua da rota. */
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title
    const meta = document.querySelector<HTMLMetaElement>(DEFAULT_DESCRIPTION_SELECTOR)
    if (meta) meta.content = description
  }, [title, description])
}
