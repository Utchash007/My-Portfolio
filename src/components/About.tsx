import { site } from '../data/site';

export default function About() {
  return (
    <section className="wrap portrait section" id="about">
      <div className="print">
        <img src="/profile.jpg" alt={site.name} loading="lazy" />
      </div>
      <div>
        <h2>About me</h2>
        <p>I’m Shariar, a software engineer based in Dhaka, Bangladesh.</p>
        <p>I’ve worked on billing software for internet providers and tools that extract structured data from documents. I’m interested in backend engineering, DevOps and applied machine learning.</p>
        <p>Competitive programming taught me how to break problems down. At BUP Infotech Club, I helped younger programmers do the same through weekly contests and training sessions.</p>
        <div className="actions">
          <a href={site.sameAs[0]}>GitHub</a>
          <a href={site.sameAs[1]}>LinkedIn</a>
          <a href={'mailto:' + site.email}>Email</a>
        </div>
      </div>
    </section>
  );
}
