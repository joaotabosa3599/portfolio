import { projects } from '@/data/projects'
import type { UiText } from '@/i18n/ui'
import type { Project } from '@/types/project'

/** Domínio exibido na barra da moldura — o real, quando há deploy público. */
export function projectDomain(project: Project, t: UiText) {
  if (project.links.live) return project.links.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
  if (project.frameLabel) return project.frameLabel
  return t.project.privateDomain
}

/** Status a partir dos dados: nada é afirmado além do que o projeto registra. */
export function projectStatus(project: Project, t: UiText) {
  if (project.statusLabel) return project.statusLabel
  if (project.inProgress && project.links.live) return { label: t.project.status.liveInDev, live: true }
  if (project.inProgress) return { label: t.project.status.inDev, live: false }
  if (project.links.live) return { label: t.project.status.live, live: true }
  return { label: t.project.status.done, live: false }
}

export function projectMeta(project: Project, t: UiText) {
  return [t.categories[project.category], project.kindLabel].filter(Boolean).join(' · ')
}

export function pad(value: number) {
  return String(value).padStart(2, '0')
}

/** Projetos da seção de automações; o resto é produto web. */
export function isAutomation(project: Project) {
  return project.area === 'automacao'
}

/** Procura pelo slug na lista dada (a da língua atual); sem lista, nos dados em português. */
export function findProject(slug: string, list: Project[] = projects) {
  return list.find((project) => project.slug === slug)
}
