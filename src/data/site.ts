export const site = {
  url: 'https://shariar-hasan-portfolio.vercel.app',
  name: 'Shariar Hasan',
  title: 'Shariar Hasan | Software Engineer & Full Stack Developer',
  description: 'Shariar Hasan is a software engineer in Dhaka, Bangladesh. Explore full stack development projects with React, Django and Python, AI/ML work, experience and contact details.',
  email: 'shariarhasan872@gmail.com',
  sameAs: ['https://github.com/Utchash007', 'https://linkedin.com/in/shariarhasan', 'https://x.com/utchash2001'],
};

export const pageMetadata: Record<string, { title: string; description: string }> = {
  '/': { title: site.title, description: site.description },
  '/about': { title: 'About Shariar Hasan | Software Engineer', description: 'Learn about Shariar Hasan’s software engineering background, competitive programming and full stack and AI/ML projects.' },
  '/contact': { title: 'Contact Shariar Hasan | Software Engineer', description: 'Contact Shariar Hasan in Dhaka, Bangladesh about software engineering roles, full stack development and project collaboration.' },
  '/privacy': { title: 'Privacy | Shariar Hasan', description: 'How this portfolio uses contact messages, Formspree, Vercel Analytics, Speed Insights and the optional AI terminal.' },
  '/404': { title: 'Page not found | Shariar Hasan', description: 'This portfolio page could not be found. Visit the homepage, sitemap or agent guide.' },
};
