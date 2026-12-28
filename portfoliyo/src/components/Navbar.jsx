const navItems = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'services', label: 'Xizmatlar' },
  { id: 'projects', label: 'Loyihalar' },
  { id: 'about', label: 'Biz haqimizda' },
  { id: 'contact', label: 'Aloqa' },
];

export default function Navbar({ activePage, onNavigate }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <button className="brand" onClick={() => onNavigate('home')}>
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="3" fill="#6366f1" />
            <ellipse
              cx="16"
              cy="16"
              rx="13"
              ry="5"
              stroke="#6366f1"
              strokeWidth="1.8"
              transform="rotate(30 16 16)"
            />
            <ellipse
              cx="16"
              cy="16"
              rx="13"
              ry="5"
              stroke="#6366f1"
              strokeWidth="1.8"
              transform="rotate(-30 16 16)"
            />
          </svg>
          <div>
            Atom<span>Lab</span>
          </div>
        </button>

        <nav className="nav-links">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`nav-btn ${activePage === item.id ? 'active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <button
          onClick={() => onNavigate('contact')}
          className="btn-primary"
        >
          Buyurtma berish
        </button>
      </div>
    </header>
  );
}