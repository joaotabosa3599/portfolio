/** Textos da página de perfil em inglês; a foto (caminhos e medidas) vem de profile.ts. */
export const profileEn: { alt: string; summary: string[]; principles: string[] } = {
  alt: 'Side portrait of João Tabosa, smiling and looking to the left, wearing a yellow T-shirt and a badge.',
  summary: [
    'Full-Stack Developer and automation developer, Computer Engineering student at UFC. I build complete products, from modeling the schema and permissions in the database to the last interface animation, and bots that take repetitive work off the team.',
    'I started with front-end. Building applications from scratch, with the database, authentication, real-time APIs and the interface, took me to real full-stack. Today, in my internship at RF Group, I build services shared by the whole group, with the access boundary decided in the database, and automations: a WhatsApp bot for the social-security clients and a robot that reads the case-management system for the team.',
    'In parallel I maintain Debrief, a trading journal SaaS that I use as a lab for architecture and product before taking the ideas to work.',
  ],
  principles: [
    'Schema modeled before the screen; permissions tested on a disposable Postgres before deploy.',
    'Authorization at the boundary, not in the interface: RLS, security definer RPCs and signed webhooks.',
    'Typed components, predictable state and motion with purpose, keyboard accessible.',
  ],
}
