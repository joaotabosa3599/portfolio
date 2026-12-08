export type ProjectCategory = 'E-commerce' | 'Web App' | 'SaaS' | 'Landing Page' | 'Ferramenta' | 'Jogo' | 'Automação'

export interface ProjectLinks {
  github?: string
  live?: string
}

export interface CaseStudy {
  overview: string
  problem: string
  process: string
  solution: string
  technologies: string[]
  challenges: string
  result: string
  gallerySteps: string[]
}

/** Resumo compacto para o showcase: três linhas que fazem o projeto parecer trabalho real. */
export interface ProjectBrief {
  problem: string
  contribution: string
  result: string
}

/** Fragmento de interface real (HTML/CSS) que acompanha a screenshot no showcase. */
export interface ProjectHighlight {
  label: string
  lines: string[]
}

/** Slugs de todos os projetos: as versões em outras línguas precisam cobrir cada um. */
export type ProjectSlug =
  | 'debrief'
  | 'constela-orion'
  | 'connect-valley'
  | 'mapa-disc'
  | 'central-chamados'
  | 'site-loading'
  | 'goup-training'
  | 'ana-bijus'
  | 'cinesol-cinema'
  | 'jogo-da-velha'
  | 'bot-previdenciario'
  | 'bot-relatorio'
  | 'bot-connect-valley'

export interface Project {
  id: string
  slug: ProjectSlug
  /** Slugs antigos que ainda podem estar em links por aí; redirecionam para `slug`. */
  previousSlugs?: string[]
  title: string
  tagline: string
  category: ProjectCategory
  featured: boolean
  isPlaceholder: boolean
  tech: string[]
  links: ProjectLinks
  accent: 'violet' | 'cyan' | 'amber' | 'emerald' | 'sky' | 'rose'
  /** Usado como fallback visual quando não há `image`. */
  visual?: 'ecommerce' | 'cinema' | 'saas' | 'placeholder'
  /** Screenshot real do projeto (caminho em /public). Tem prioridade sobre `visual`. */
  image?: string
  /** Nota de colaboração, quando o projeto foi construído com outra pessoa. */
  collaboration?: string
  /** Projeto corporativo/de terceiros em que atuo como desenvolvedor, não um projeto pessoal. */
  kind?: 'corporate'
  /** Como me descrevo dentro de um projeto corporativo (ex.: "Desenvolvedor Full-Stack no time"). */
  role?: string
  /** Projeto real e com case study, mas ainda sem repositório público ou deploy. */
  inProgress?: boolean
  /** Entra no showcase principal da home (os demais vão para o índice). */
  showcase?: boolean
  /** Rótulo curto do tipo de trabalho, exibido junto da categoria. */
  kindLabel?: string
  brief?: ProjectBrief
  /** Em que parte da home o projeto aparece: produtos web (padrão) ou automações. */
  area?: 'web' | 'automacao'
  /** Texto da barra da moldura quando não há domínio público (ex.: "WhatsApp · demonstração"). */
  frameLabel?: string
  /** Status explícito, quando os campos de link não contam a história (ex.: uso interno). */
  statusLabel?: { label: string; live: boolean }
  highlight?: ProjectHighlight
  caseStudy?: CaseStudy
}

/**
 * Campos de um projeto que mudam de língua. Links, stack curta, categoria,
 * imagem e flags ficam no dado base; a versão traduzida só substitui estes.
 */
export interface ProjectText {
  title: string
  tagline: string
  kindLabel?: string
  role?: string
  collaboration?: string
  frameLabel?: string
  statusLabel?: { label: string; live: boolean }
  brief?: ProjectBrief
  highlight?: ProjectHighlight
  caseStudy?: CaseStudy
}
