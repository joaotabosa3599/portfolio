import { useMemo } from 'react'
import { experience, type ExperienceEntry } from '@/data/experience'
import { experienceEn } from '@/data/experience.en'
import { profile } from '@/data/profile'
import { profileEn } from '@/data/profile.en'
import { projects } from '@/data/projects'
import { projectsEn } from '@/data/projects.en'
import { site } from '@/data/site'
import { siteEn } from '@/data/site.en'
import { capabilities, stackSupport, type Capability, type StackSupport } from '@/data/skills'
import { capabilitiesEn, stackSupportEn } from '@/data/skills.en'
import { useLocale } from '@/i18n/useLocale'
import type { Locale } from '@/i18n/locale'
import type { Project } from '@/types/project'

export interface LocalizedSite {
  name: string
  role: string
  tagline: string
  status: string
  email: string
  location: string
  social: typeof site.social
  nav: { label: string; href: string; index: string }[]
}

export function localizeSite(locale: Locale): LocalizedSite {
  if (locale === 'pt') return { ...site, nav: site.nav.map((item) => ({ ...item })) }
  return {
    ...site,
    role: siteEn.role,
    tagline: siteEn.tagline,
    status: siteEn.status,
    location: siteEn.location,
    nav: site.nav.map((item) => ({ ...item, label: siteEn.nav[item.href] ?? item.label })),
  }
}

export function localizeProjects(locale: Locale): Project[] {
  if (locale === 'pt') return projects
  return projects.map((project) => ({ ...project, ...projectsEn[project.slug] }))
}

export function localizeExperience(locale: Locale): ExperienceEntry[] {
  if (locale === 'pt') return experience
  return experience.map((entry) => {
    const text = experienceEn[entry.id]
    if (!text) return entry
    const { work: workLabels, ...rest } = text
    return {
      ...entry,
      ...rest,
      work: entry.work?.map((item) => ({ ...item, label: (item.slug && workLabels?.[item.slug]) || item.label })),
    }
  })
}

export function localizeCapabilities(locale: Locale): Capability[] {
  if (locale === 'pt') return capabilities
  return capabilities.map((capability) => ({ ...capability, ...capabilitiesEn[capability.id] }))
}

export function localizeStackSupport(locale: Locale): StackSupport[] {
  return locale === 'pt' ? stackSupport : stackSupportEn
}

export function localizeProfile(locale: Locale) {
  if (locale === 'pt') return profile
  return {
    ...profile,
    photo: { ...profile.photo, alt: profileEn.alt },
    summary: profileEn.summary,
    principles: profileEn.principles,
  }
}

/** Conteúdo (dados) na língua da rota. As referências são estáveis por língua. */
export function useSite() {
  const locale = useLocale()
  return useMemo(() => localizeSite(locale), [locale])
}
export function useProjects() {
  const locale = useLocale()
  return useMemo(() => localizeProjects(locale), [locale])
}
export function useExperience() {
  const locale = useLocale()
  return useMemo(() => localizeExperience(locale), [locale])
}
export function useCapabilities() {
  const locale = useLocale()
  return useMemo(() => localizeCapabilities(locale), [locale])
}
export function useStackSupport() {
  return localizeStackSupport(useLocale())
}
export function useProfile() {
  const locale = useLocale()
  return useMemo(() => localizeProfile(locale), [locale])
}
