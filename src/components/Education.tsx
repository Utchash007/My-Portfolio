import { education, voluntaryExperience } from '../data/skills';

export default function Education() {
  return (
    <section id="education" className="wrap split education">
      <h2>Education &amp; mentoring</h2>
      <div>
        {education.filter(edu => edu.degree !== 'Higher Secondary Certificate (HSC)').map(edu => (
          <article key={edu.degree}>
            <h3>{edu.degree}</h3>
            <p>{edu.institution}</p>
            <p className="date">{edu.duration}{edu.grade && <span>CGPA {edu.grade}</span>}</p>
            <p>{edu.description}</p>
          </article>
        ))}
        {voluntaryExperience.map(job => (
          <article key={job.company}>
            <h3>{job.position}</h3>
            <p>{job.company}</p>
            <p className="date">{job.duration}</p>
            <p>{job.description}</p>
            <p className="technologies">{job.technologies.join(', ')}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
