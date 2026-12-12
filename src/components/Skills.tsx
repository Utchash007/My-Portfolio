import { skills } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="band">
      <div className="wrap split">
        <h2>Technical skills</h2>
        <dl className="skills">
          {skills.map(({ label, items }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {items.map(({ name, href }, index) => (
                  <span key={name}>
                    {href ? <a href={href} target="_blank" rel="noopener noreferrer">{name}</a> : name}
                    {index < items.length - 1 && ', '}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
