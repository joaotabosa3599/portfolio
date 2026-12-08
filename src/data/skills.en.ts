import type { Capability, StackSupport } from '@/data/skills'

/** Textos das capacidades em inglês, por `id`. Camada, evidências e ordem vêm de skills.ts. */
export const capabilitiesEn: Record<Capability['id'], Pick<Capability, 'title' | 'principle' | 'tech'>> = {
  data: {
    title: 'Data and infrastructure',
    principle:
      'Schema modeled before the screen. Permissions decided in the database and tested on a disposable Postgres before any deploy.',
    tech: ['PostgreSQL', 'Supabase', 'Row Level Security', 'Isolated schemas', 'Migrations', 'Vercel'],
  },
  application: {
    title: 'Logic and integration',
    principle:
      'Authorization at the boundary, not on the screen: security definer RPCs, API keys with a digest, signed webhooks and sync between systems.',
    tech: ['TypeScript', 'Node.js', 'Python', 'REST APIs', 'Supabase Auth', 'security definer RPCs', 'HMAC-SHA256', 'Selenium', 'WhatsApp (Baileys)'],
  },
  interface: {
    title: 'Interface and experience',
    principle:
      'Typed components, predictable state and motion with purpose. Keyboard accessible and responsive by default.',
    tech: ['React', 'Next.js (App Router)', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Three.js', 'Canvas 2D'],
  },
}

export const stackSupportEn: StackSupport[] = [
  {
    title: 'Quality',
    tech: ['Vitest', 'Testing Library', 'Playwright (E2E)', 'Permission tests on a local Postgres'],
  },
  {
    title: 'Delivery',
    tech: ['Git · GitHub', 'Vercel', 'Capacitor (iOS/Android)', 'PWA'],
  },
]
