# Portfolio Website

## Agent readiness

`npm run build` renders the homepage, `/about`, `/contact`, `/privacy` and a 404 page into complete HTML. Markdown is generated from that same rendered content, so project details stay in sync. The build extracts repeated SVG paths into `/icons.svg` and includes a no-JavaScript style fallback for initially hidden animations. The React app keeps its existing animations and interactive features.

Vercel routes document requests through `api/content.js`, which serves the generated HTML or Markdown according to `Accept`, including quality values and exclusions. Both representations send `Vary: Accept`. Negotiated responses use `Cache-Control: private, no-store` to prevent a CDN from mixing HTML and Markdown. Static assets retain Vercel's normal handling. The function requires `generated/content.json`, included by `vercel.json`; deploy the complete project, not just `dist` to a static host.

Public documents: `/`, `/about`, `/contact`, `/privacy`. Direct Markdown: `/index.md`, `/about.md`, `/contact.md`, `/privacy.md`. Discovery: `/llms.txt`, `/robots.txt`, `/sitemap.xml`. Unknown paths return HTTP 404 with HTML or Markdown and links to discovery resources. Existing images, resume downloads, section navigation, Formspree contact submission and the optional AI terminal remain available.

### Verification

```powershell
npm test                         # Build, HTTP behavior, formats, content and all public assets
npm run lint
npx playwright install chromium # Once, unless using an installed browser
npm run test:browser             # Desktop/mobile and JavaScript-disabled checks
npm run preview                 # Local routing adapter on http://127.0.0.1:4173
```

On Windows with Edge installed, set `$env:PLAYWRIGHT_CHANNEL='msedge'` before the browser checks. The local adapter uses the production handler and configured route order; it does not reproduce Vercel's platform routing or CDN. After deploying this commit, run the endpoint suite against the deployment:

```powershell
$env:TEST_BASE_URL='https://shariar-hasan-portfolio.vercel.app'
npm run verify:endpoints
Remove-Item Env:TEST_BASE_URL
curl.exe -sS -L -i -H 'Accept: text/markdown' https://shariar-hasan-portfolio.vercel.app/
curl.exe -sS -L -i -H 'Accept: text/html' https://shariar-hasan-portfolio.vercel.app/
curl.exe -sS -L -i -H 'Accept: text/markdown' https://shariar-hasan-portfolio.vercel.app/__readiness-404-probe
```

The last response must be **404**, **text/markdown**, and contain an explanation and a discovery link. A status-only check is insufficient. Browser tests do not submit contact messages or call the AI service.

### Remaining owner decisions

- Identity markup uses `Person` with the already-public email and Dhaka/Bangladesh address. No company name, street address or business registration is invented. Add an `Organization` only if this portfolio also represents a real business and its identity/contact/address can be confirmed; the organization-specific audit may remain unsatisfied for a personal portfolio.
- Confirm the deployed AI provider and any specific retention/deletion commitments before expanding the privacy notice. The notice describes the integrations visible in this repository without inventing provider guarantees.
- Deploy through the existing Vercel project, submit the sitemap through the owner's Search Console account, and rerun the Ora audit. Search rankings and the new readiness score cannot be established from local tests.

Implementation references: [Markdown negotiation](https://acceptmarkdown.com/guides/accept-text-markdown), [llms.txt format](https://llmstxt.org/), [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json), [Person schema](https://schema.org/Person).

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS. Features smooth animations, dark mode support, and a professional design.

## 🚀 Features

- **Responsive Design**: Works perfectly on all devices
- **Dark Mode**: Toggle between light and dark themes
- **Smooth Animations**: Powered by Framer Motion
- **Modern UI**: Clean and professional design with Tailwind CSS
- **Contact Form**: Functional contact form with validation
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Vite for optimal performance

## 🛠️ Technologies Used

- **React 18** - Frontend framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **JavaScript** - Programming language


## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## 📝 Customization

### Personal Information

1. **Update personal details** in the components:
   - `src/components/Hero.jsx` - Name, title, and description
   - `src/components/About.jsx` - About text and personal info
   - `src/components/Contact.jsx` - Contact information

2. **Update social links** in:
   - `src/components/Hero.jsx`
   - `src/components/Contact.jsx`
   - `src/components/Footer.jsx`

### Projects

Edit `src/data/projects.js` to add your own projects:

```javascript
export const projects = [
  {
    id: 1,
    title: "Your Project Name",
    description: "Project description...",
    image: "/project-image.jpg",
    technologies: ["React", "Node.js", "MongoDB"],
    github: "https://github.com/username/project",
    live: "https://project-demo.com",
    featured: true
  }
];
```

### Skills

Update `src/data/skills.js` with your skills and experience:

```javascript
export const skills = {
  frontend: [
    { name: "React", level: 90, icon: "⚛️" },
    // Add more skills...
  ],
  // Add more categories...
};
```

### Images

1. Add your profile picture as `public/profile.jpg`
2. Add project images to the `public/` folder
3. Add your resume as `public/resume.pdf`

### Styling

- Modify `tailwind.config.js` to customize colors and theme
- Update `src/index.css` for global styles
- Edit component classes for specific styling

## 🎨 Color Scheme

The portfolio uses a custom color palette defined in `tailwind.config.js`:

- **Primary**: Blue shades (`primary-50` to `primary-900`)
- **Dark**: Gray shades for dark mode (`dark-50` to `dark-900`)
- **Accent**: Purple for gradients and highlights

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🌙 Dark Mode

Dark mode is automatically detected based on user preference and can be toggled manually. The theme preference is saved in localStorage.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

### Other Platforms

The project can be deployed to any static hosting service that supports React applications.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

