import { useLayoutEffect, useRef } from 'react'
import { ArrowUpRight, X } from 'lucide-react'
import TrackerVisual from './TrackerVisual'

function ProjectDetail({ project, onClose }) {
  const dialogRef = useRef(null)

  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  const handleClick = (event) => {
    if (event.target === dialogRef.current) onClose()
  }

  const note = project
    ? project.note ||
      (project.status?.tone === 'private'
        ? 'The source is private. A walk-through is available on request.'
        : project.status?.tone === 'dev'
          ? 'Not released yet. A build is available on request.'
          : null)
    : null

  return (
    <dialog ref={dialogRef} className="detail" onCancel={handleCancel} onClick={handleClick} aria-labelledby="detail-title">
      {project ? (
        <div className="detail-sheet">
          <header className="detail-head">
            {project.icon ? <img className="detail-icon" src={project.icon} alt="" /> : null}
            <div className="detail-heading">
              <h2 id="detail-title">{project.title}</h2>
              <p className="detail-meta">
                {project.category}
                {project.status ? <span className={`card-status is-${project.status.tone}`}>{project.status.label}</span> : null}
              </p>
            </div>
            <button type="button" className="icon-button" onClick={onClose} aria-label="Close project">
              <X size={18} strokeWidth={1.8} />
            </button>
          </header>

          <div className="detail-art" style={{ viewTransitionName: 'project-art' }}>
            {project.video ? (
              <video
                src={project.video.src}
                poster={project.video.poster}
                autoPlay
                muted
                loop
                playsInline
                aria-label={`${project.title}: screen recording of the app running`}
              />
            ) : project.feature ? (
              <img src={project.feature} alt={`${project.title}`} />
            ) : project.screens[0] ? (
              <img src={project.screens[0]} alt={`${project.title} screen`} className="detail-art-screen" />
            ) : null}
          </div>

          <div className="detail-body">
            <p className="detail-tagline">{project.tagline}</p>
            {project.description !== project.tagline ? <p className="detail-description">{project.description}</p> : null}

            <dl className="detail-facts">
              <div>
                <dt>Built with</dt>
                <dd>{project.stack.join(' · ')}</dd>
              </div>
              {project.links.length > 0 ? (
                <div>
                  <dt>Links</dt>
                  <dd className="detail-links">
                    {project.links.map((link) => (
                      <a key={link.href} className="link" href={link.href} target="_blank" rel="noreferrer">
                        {link.label}
                        <ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
                      </a>
                    ))}
                  </dd>
                </div>
              ) : null}
              {note ? (
                <div>
                  <dt>Note</dt>
                  <dd>{note}</dd>
                </div>
              ) : null}
            </dl>

            {project.id === 'screen-tracker' ? (
              <figure className="detail-diagram">
                <figcaption>How it works</figcaption>
                <TrackerVisual />
              </figure>
            ) : null}
          </div>

          {project.screens.length + project.gallery.length > 1 ? (
            <section className="detail-gallery" aria-label={`${project.title} gallery`}>
              <h3>Gallery</h3>
              <div className="gallery-track">
                {project.screens.map((src) => (
                  <img className="gallery-shot is-portrait" key={src} src={src} alt={`${project.title} screen`} loading="lazy" />
                ))}
                {project.gallery.map((src) => (
                  <img className="gallery-shot" key={src} src={src} alt={`${project.title}`} loading="lazy" />
                ))}
              </div>
            </section>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}

export default ProjectDetail
