export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          &times;
        </button>
        <span className="card-tag">{project.category}</span>
        <h3 style={{ fontSize: 24, margin: '14px 0 10px', color: '#fff' }}>
          {project.title}
        </h3>
        <p style={{ fontSize: 14, color: '#d4d4d8', marginBottom: 24 }}>
          {project.description}
        </p>
        <div className="card-actions">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Saytga o&apos;tish →
          </a>
          <button onClick={onClose} className="btn-secondary">
            Yopish
          </button>
        </div>
      </div>
    </div>
  );
}