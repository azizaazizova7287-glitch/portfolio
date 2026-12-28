import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import { projects } from './data/projects';

export default function App() {
  const [page, setPage] = useState('home');
  const [activeFilter, setActiveFilter] = useState('Barchasi');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);

  const filters = useMemo(
    () => ['Barchasi', ...new Set(projects.map((p) => p.filter))],
    []
  );

  const filteredProjects = useMemo(
    () =>
      activeFilter === 'Barchasi'
        ? projects
        : projects.filter((p) => p.filter === activeFilter),
    [activeFilter]
  );

  const navigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    e.currentTarget.reset();
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 3000);
  };

  const renderCard = (p) => (
    <div key={p.id} className="card">
      <div>
        <span className="card-tag">{p.category}</span>
        <h3>{p.title}</h3>
        <p>{p.description}</p>
      </div>
      <div className="card-actions">
        <a
          href={p.url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
        >
          Saytga o&apos;tish →
        </a>
        <button
          onClick={() => setSelectedProject(p)}
          className="btn-secondary"
        >
          Batafsil
        </button>
      </div>
    </div>
  );

  return (
    <div>
      <Navbar activePage={page} onNavigate={navigate} />

      <main>
        {page === 'home' && (
          <>
            <section className="hero">
              <span className="badge">Zamonaviy veb-yechimlar studiyasi</span>
              <h1>
                G&apos;oyalaringizni{' '}
                <span className="gradient-text">raqamli mahsulotga</span>{' '}
                aylantiramiz
              </h1>
              <p>
                Biznes va shaxsiy loyihalar uchun tezkor, zamonaviy va barcha
                qurilmalarga moslashuvchan veb-saytlar yaratamiz.
              </p>
              <div className="hero-actions">
                <button
                  onClick={() => navigate('projects')}
                  className="btn-primary"
                >
                  Loyihalarni ko&apos;rish
                </button>
                <button
                  onClick={() => navigate('services')}
                  className="btn-secondary"
                >
                  Xizmatlarimiz
                </button>
              </div>
            </section>

            <section className="section container">
              <div className="section-header">
                <div>
                  <h2 className="section-title">Tanlangan loyihalar</h2>
                  <p className="section-sub">So&apos;nggi yaratilgan veb-saytlar</p>
                </div>
                <button
                  onClick={() => navigate('projects')}
                  className="nav-btn active"
                >
                  Barchasi →
                </button>
              </div>
              <div className="grid-2">{projects.map(renderCard)}</div>
            </section>
          </>
        )}

        {page === 'services' && (
          <section className="section container">
            <h2 className="section-title" style={{ marginBottom: 28 }}>
              Xizmatlar
            </h2>
            <div className="grid-3">
              <div className="card">
                <span className="card-tag">01</span>
                <h3>Veb-saytlar</h3>
                <p>
                  Biznes va shaxsiy sahifalar uchun tezkor hamda chiroyli
                  saytlar.
                </p>
              </div>
              <div className="card">
                <span className="card-tag">02</span>
                <h3>E-commerce</h3>
                <p>
                  Mahsulotlarni onlayn ko&apos;rish va xarid qilish uchun
                  internet-do&apos;konlar.
                </p>
              </div>
              <div className="card">
                <span className="card-tag">03</span>
                <h3>UI/UX Dizayn</h3>
                <p>
                  Foydalanuvchilar uchun qulay, zamonaviy va estetik
                  interfeyslar.
                </p>
              </div>
            </div>
          </section>
        )}

        {page === 'projects' && (
          <section className="section container">
            <div className="section-header">
              <div>
                <h2 className="section-title">Barcha loyihalar</h2>
                <p className="section-sub">Amalga oshirilgan ishlarimiz</p>
              </div>
              <div className="filters">
                {filters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setActiveFilter(f)}
                    className={`filter-btn ${
                      activeFilter === f ? 'active' : ''
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid-3">{filteredProjects.map(renderCard)}</div>
          </section>
        )}

        {page === 'about' && (
          <section className="section container">
            <h2 className="section-title" style={{ marginBottom: 16 }}>
              Biz haqimizda
            </h2>
            <p className="section-sub" style={{ fontSize: 17, maxWidth: 680 }}>
              AtomLab zamonaviy veb-saytlar va internet-do&apos;konlar
              yaratishga qaratilgan raqamli studiya. Maqsadimiz — tezkor, qulay
              va chiroyli raqamli mahsulotlar yaratish.
            </p>
          </section>
        )}

        {page === 'contact' && (
          <section className="section container">
            <div className="form-box">
              <h2 className="section-title" style={{ textAlign: 'center' }}>
                Aloqa
              </h2>
              <p
                className="section-sub"
                style={{ textAlign: 'center', marginTop: 8 }}
              >
                Savol yoki loyiha bo&apos;yicha xabar qoldiring.
              </p>
              <form onSubmit={handleContactSubmit} className="form-group">
                <input
                  className="input"
                  type="text"
                  required
                  placeholder="Ismingiz"
                />
                <input
                  className="input"
                  type="email"
                  required
                  placeholder="Email manzilingiz"
                />
                <textarea
                  className="input"
                  rows="4"
                  required
                  placeholder="Xabaringiz..."
                />
                <button type="submit" className="btn-primary">
                  Yuborish
                </button>
              </form>
            </div>
          </section>
        )}
      </main>

      <footer className="footer">
        © 2026 AtomLab. Barcha huquqlar himoyalangan.
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {toastVisible && <div className="toast">Xabaringiz yuborildi!</div>}
    </div>
  );
}