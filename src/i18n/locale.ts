export type Locale = 'pt' | 'en'

/** Prefixo das rotas em inglês; o português continua na raiz. */
const EN_PREFIX = '/en'

/** Pares de rota PT → EN (o resto do caminho, como o slug, é preservado). */
const SEGMENTS: [pt: string, en: string][] = [
  ['/projetos/', '/projects/'],
  ['/perfil', '/profile'],
]

export function localeFromPath(pathname: string): Locale {
  return pathname === EN_PREFIX || pathname.startsWith(`${EN_PREFIX}/`) ? 'en' : 'pt'
}

export function isHomePath(pathname: string) {
  return pathname === '/' || pathname === EN_PREFIX || pathname === `${EN_PREFIX}/`
}

/** Início da página na língua pedida. */
export function homePath(locale: Locale) {
  return locale === 'en' ? EN_PREFIX : '/'
}

/**
 * Converte um caminho canônico (o do português, ex.: `/perfil`, `/projetos/x`,
 * `/#projetos`, `#sobre`) para a língua pedida. Âncoras puras (`#sobre`)
 * passam sem mudança: valem na página em que o usuário já está.
 */
export function localizePath(path: string, locale: Locale) {
  if (path.startsWith('#') || locale === 'pt') return path
  const hashAt = path.indexOf('#')
  const base = hashAt === -1 ? path : path.slice(0, hashAt)
  const hash = hashAt === -1 ? '' : path.slice(hashAt)
  if (base === '/' || base === '') return `${EN_PREFIX}${hash}`
  for (const [pt, en] of SEGMENTS) {
    if (base.startsWith(pt)) return `${EN_PREFIX}${en}${base.slice(pt.length)}${hash}`
  }
  return `${EN_PREFIX}${base}${hash}`
}

/** Caminho equivalente na outra língua, para o seletor PT/EN. */
export function switchLocalePath(pathname: string, hash: string, target: Locale) {
  let canonical = pathname
  if (localeFromPath(pathname) === 'en') {
    const rest = pathname.slice(EN_PREFIX.length) || '/'
    canonical = rest
    for (const [pt, en] of SEGMENTS) {
      if (rest.startsWith(en)) {
        canonical = `${pt}${rest.slice(en.length)}`
        break
      }
    }
  }
  if (canonical.length > 1 && canonical.endsWith('/')) canonical = canonical.slice(0, -1)
  return localizePath(`${canonical}${hash}`, target)
}
