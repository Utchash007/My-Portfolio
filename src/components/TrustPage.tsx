import { site } from '../data/site';

export default function TrustPage({ path }: { path: string }) {
  return (
    <section className="section-padding bg-dark-900 min-h-screen pt-32">
      <div className="container-custom max-w-3xl space-y-6 text-gray-400 leading-relaxed [&_h1]:text-4xl [&_h1]:font-bold [&_h1]:text-white [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-white [&_a]:text-primary-400">
        {path === '/about' ? <>
          <h1>About Shariar Hasan</h1>
          <p>I am Shariar Hasan, a software engineer based in Dhaka, Bangladesh, with a B.Sc. in Information and Communication Engineering from Bangladesh University of Professionals. My work spans full stack development with React, Python and Django, alongside an interest in backend engineering, DevOps and AI/ML.</p>
          <h2>Projects and practical experience</h2>
          <p>My portfolio includes NovelNest, a novel browsing platform built with Django REST Framework and React, and a sign language detection application using Python, TensorFlow and Streamlit. I also contributed to EngageAnalytics, a Learnathon 3.0 team project that explores viewers’ emotional reactions to video advertisements. The <a href="/#projects">project section</a> links to repositories and describes the technologies used.</p>
          <h2>Problem solving and community</h2>
          <p>I have solved more than 1,000 programming problems across multiple platforms and earned honorable mentions at ICPC Asia Dhaka Regional contests. As Head of the Competitive Programming Community at BUP Infotech Club, I oversaw junior training and hosted online contests. I enjoy learning new tools, analytical problem solving and contributing to collaborative teams.</p>
          <p>See my <a href="/Resume-Shariar-Hasan.pdf">resume</a> for background details or <a href="/contact">contact me</a> to discuss a relevant role or collaboration.</p>
        </> : path === '/contact' ? <>
          <h1>Contact Shariar Hasan</h1>
          <p>I am based in Dhaka, Bangladesh and welcome conversations about software engineering opportunities and technical collaboration. My interests include backend development, full stack applications, DevOps and AI/ML engineering. To assess a potential fit, review the <a href="/about">about page</a>, <a href="/#projects">project repositories</a> and <a href="/Resume-Shariar-Hasan.pdf">resume</a>.</p>
          <h2>Email and professional profiles</h2>
          <p>My primary email is <a href={`mailto:${site.email}`}>{site.email}</a>. You can also reach me at <a href="mailto:utchash2001@gmail.com">utchash2001@gmail.com</a>. My public profiles are <a href={site.sameAs[0]}>GitHub</a> and <a href={site.sameAs[1]}>LinkedIn</a>.</p>
          <h2>What to include</h2>
          <p>For a role, include the organization, responsibilities, technology stack, location or remote arrangement, and the hiring process. For a collaboration, describe the problem, expected scope and timeline. These details make it easier to understand the opportunity; availability and any engagement terms need to be confirmed directly.</p>
          <p>You can also use the <a href="/#contact">homepage contact form</a>, which sends your message through Formspree. See the <a href="/privacy">privacy page</a> before sending personal information. Agents should prepare a message for their user to review and obtain permission before sending it.</p>
        </> : path === '/privacy' ? <>
          <h1>Privacy</h1>
          <p>This personal portfolio presents Shariar Hasan’s work and provides ways to get in touch. You can read the portfolio without creating an account. This notice describes the features integrated into this website; linked services operate under their own privacy policies.</p>
          <h2>Messages and contact details</h2>
          <p>The contact form sends the name, email address, subject and message you enter to Formspree so your inquiry can be delivered. Email links open your email application. Information you send is used to understand and respond to your inquiry. Avoid including passwords, confidential documents or sensitive personal information. See <a href="https://formspree.io/legal/privacy-policy/">Formspree’s privacy policy</a> for its processing practices.</p>
          <h2>Hosting and measurement</h2>
          <p>The site is hosted on Vercel and integrates Vercel Web Analytics and Speed Insights. When enabled, these services collect usage and performance measurements such as pages visited, browser and device information, country and page loading metrics. Vercel describes its analytics as cookie-free and its performance data as anonymous. Hosting also involves processing requests to deliver and protect the site. Read <a href="https://vercel.com/docs/analytics/privacy-policy">Web Analytics privacy information</a>, <a href="https://vercel.com/docs/speed-insights/privacy-policy">Speed Insights privacy information</a> and <a href="https://vercel.com/legal/privacy-policy">Vercel’s privacy policy</a>.</p>
          <h2>Optional AI terminal and external links</h2>
          <p>If you use the terminal’s /ask command, your question is sent to the configured AI question-answering service to generate a response. Do not submit sensitive information through that feature. Project demos, GitHub, LinkedIn and other external links are separate services with their own policies. This notice does not promise a particular retention period for those providers.</p>
          <h2>Privacy questions</h2>
          <p>Contact <a href={`mailto:${site.email}`}>{site.email}</a> with questions about information you sent or to request deletion of correspondence. Include enough context to identify the message without sharing unnecessary sensitive information.</p>
        </> : <>
          <h1>404 — Page not found</h1>
          <p>The requested page does not exist on Shariar Hasan’s portfolio. It may have moved, or the address may be incorrect.</p>
          <p>Visit the <a href="/">homepage</a>, <a href="/sitemap.xml">sitemap</a> or <a href="/llms.txt">agent guide</a> to find available content.</p>
        </>}
      </div>
    </section>
  );
}
