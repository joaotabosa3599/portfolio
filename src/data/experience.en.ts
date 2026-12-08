import type { ExperienceEntry } from '@/data/experience'

/** Textos de cada entrada da trajetória em inglês, por `id`. Estrutura e slugs vêm de experience.ts. */
export type ExperienceText = Pick<ExperienceEntry, 'period' | 'org' | 'role' | 'summary'> & {
  /** Rótulo de cada item de `work`, pelo slug do projeto. */
  work?: Record<string, string>
}

export const experienceEn: Record<string, ExperienceText> = {
  'rf-group': {
    period: 'Current',
    org: 'RF Group',
    role: 'Software Development Intern',
    summary:
      'Services shared by the whole group, with the access boundary decided in the database: isolated schemas, security definer RPCs, RLS and signed webhooks. From the schema to the native app. Also automations: a WhatsApp bot for clients and a robot that reads the case-management system.',
    work: {
      'connect-valley': 'Connect Valley 2026',
      'mapa-disc': 'Mapa DISC',
      'central-chamados': 'RFG Help Desk',
      'bot-previdenciario': 'Social Security Bot',
      'bot-relatorio': 'Daily Report Bot',
    },
  },
  'loading-jr': {
    period: '2026',
    org: 'Loading Jr',
    role: 'Trainee · Front-end',
    summary:
      "Selection process with CineSol Cinema, in a pair and from a Figma design. Then the front-end of GoUp Training as part of a team: dentist area, admin dashboard and institutional site. Finally, the redesign of Loading's own website.",
    work: {
      'site-loading': 'Loading Jr Website',
      'goup-training': 'GoUp Training',
      'cinesol-cinema': 'CineSol Cinema',
    },
  },
  debrief: {
    period: 'Ongoing',
    org: 'Personal project',
    role: 'Debrief',
    summary:
      'Financial journal SaaS for traders, from the database with RLS to the interface. It is the lab where I test architecture and product before taking them to work.',
    work: { debrief: 'Debrief' },
  },
  ufc: {
    period: 'In progress',
    org: 'UFC',
    role: 'Computer Engineering',
    summary: 'Computing fundamentals, data structures and software architecture: the base for everything above.',
  },
}
