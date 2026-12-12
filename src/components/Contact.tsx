import { site } from '../data/site';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="wrap split">
        <div>
          <h2>Get in touch</h2>
          <p>I’m open to full-time roles and freelance projects.</p>
          <address>
            <a href={'mailto:' + site.email}>{site.email}</a>
            <a href="mailto:utchash2001@gmail.com">utchash2001@gmail.com</a>
            Dhaka, Bangladesh
          </address>
          <div className="actions">
            <a href={site.sameAs[0]}>GitHub</a>
            <a href={site.sameAs[1]}>LinkedIn</a>
            <a href={site.sameAs[2]}>X</a>
          </div>
        </div>
        <form action="https://formspree.io/f/xovlopeg" method="POST">
          <div className="fields">
            <label htmlFor="name">Name<input type="text" id="name" name="name" autoComplete="name" required /></label>
            <label htmlFor="email">Email<input type="email" id="email" name="email" autoComplete="email" spellCheck={false} required /></label>
          </div>
          <label htmlFor="subject">Subject<input type="text" id="subject" name="subject" required /></label>
          <label htmlFor="message">Message<textarea id="message" name="message" rows={5} required /></label>
          <button type="submit" className="primary">Send message</button>
        </form>
      </div>
    </section>
  );
}
