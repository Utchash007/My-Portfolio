import { useEffect, useState } from 'react';
import { projects } from '../data/projects';
import Terminal from './Terminal';

export default function Projects() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (!event.repeat) setTerminalOpen(current => !current);
      }
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, []);

  return (
    <section id="projects" className="wrap work">
      <div className="work-heading">
        <h2>Selected work</h2>
        <button id="open-terminal-btn" aria-haspopup="dialog" aria-keyshortcuts="Control+k Meta+k"
          title="Ctrl / ⌘ + K" onClick={() => setTerminalOpen(true)}>Open terminal</button>
      </div>
      <div className="project-grid">
        {projects.filter(project => project.featured).map(project => (
          <article className="project" key={project.id}>
            <div className="print">
              <img src={project.image} alt={project.title + ' interface'} loading="lazy" />
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <p className="technologies">{project.technologies.join(', ')}</p>
            <div className="actions">
              <a href={project.github} aria-label={project.title + ' source code'} target="_blank" rel="noopener noreferrer">Source code</a>
              {project.live !== '#' && (
                <a href={project.live} aria-label={project.title + ' live demo'} target="_blank" rel="noopener noreferrer">Live demo</a>
              )}
            </div>
          </article>
        ))}
      </div>
      <Terminal isOpen={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </section>
  );
}
