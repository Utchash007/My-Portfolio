import { experience } from '../data/skills';

export default function Experience() {
  return (
    <section id="experience" className="wrap section">
      <h2>Experience</h2>
      {[...experience].reverse().map(job => (
        <article className="entry split" key={job.company}>
          <div>
            <h3>{job.company}</h3>
            <p className="date">{job.duration}</p>
          </div>
          <div>
            <strong>{job.position}</strong>
            <p>{job.description}</p>
            <p className="technologies">{job.technologies.join(', ')}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
