import { defineConfig } from 'vitepress'

const guide = (file: string, text: string) => ({ text, link: `/en/guide/${file}` })

// The guide stays plain Markdown that reads well on GitHub; this file only turns it into a website,
// served at futurethinkingstudio.coachsteff.live/docs/.
export default defineConfig({
  base: '/docs/',
  lang: 'en',
  title: 'Future Thinking Studio',
  titleTemplate: ':title · Future Thinking Studio docs',
  description: 'User guide and installation guide for Future Thinking Studio, a studio for systems thinking and scenario thinking.',
  cleanUrls: true,
  lastUpdated: true,
  rewrites: { 'README.md': 'index.md' },
  ignoreDeadLinks: 'localhostLinks',
  srcExclude: ['HANDOVER.md', 'handover/**', 'KnowledgeBase/**', 'node_modules/**'],
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/docs/logo.svg' }]],
  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'Future Thinking Studio',
    nav: [
      { text: 'User guide', link: '/en/guide/01-getting-started' },
      { text: 'Installation', link: '/en/installation' },
      { text: 'Glossary', link: '/en/guide/glossary' },
      { text: 'Open the studio', link: 'https://futurethinkingstudio.coachsteff.live' },
    ],
    sidebar: [
      { text: 'Introduction', items: [{ text: 'About this guide', link: '/' }] },
      {
        text: 'User guide',
        items: [
          guide('01-getting-started', 'Getting started'),
          guide('02-projects', 'Projects'),
          guide('driving-forces', 'Driving forces'),
          guide('03-models', 'Models'),
          guide('04-simulate', 'Simulate'),
          guide('reading-a-simulation', 'Reading a simulation'),
          guide('05-feedback-loops', 'Feedback loops and archetypes'),
          guide('06-scenarios', 'Scenarios'),
          guide('07-wind-tunnel', 'Wind tunnel'),
          guide('08-presentation', 'Presentation'),
          guide('09-share', 'The Share menu'),
          guide('10-settings', 'Settings'),
          guide('11-assistant', 'The assistant'),
        ],
      },
      { text: 'The method', items: [guide('scenario-thinking', 'Scenario thinking')] },
      { text: 'Reference', items: [guide('glossary', 'Glossary'), guide('faq', 'FAQ and troubleshooting')] },
      { text: 'Running it yourself', items: [{ text: 'Installation guide', link: '/en/installation' }] },
      { text: 'About the guide', items: [{ text: 'Contributing', link: '/CONTRIBUTING' }, { text: 'Licence (CC BY-SA 4.0)', link: '/LICENSE' }] },
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/CoachSteff/future-thinking-studio-docs' }],
    editLink: {
      pattern: 'https://github.com/CoachSteff/future-thinking-studio-docs/edit/main/:path',
      text: 'Suggest a change on GitHub',
    },
    search: { provider: 'local' },
    outline: { level: [2, 3], label: 'On this page' },
    footer: {
      message: 'Text and images: CC BY-SA 4.0. The studio: AGPL-3.0-or-later.',
      copyright: 'Designed by CoachSteff · coachsteff.live',
    },
  },
})
