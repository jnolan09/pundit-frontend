// Partial: shown at the top of every view
const TABS = [
  { id: 'fixtures', label: 'Fixtures' },
  { id: 'predictions', label: 'My predictions' },
  { id: 'leaderboard', label: 'Leaderboard' },
]

export default function Navbar({ tab, onTab, username, onUsername }) {
  return (
    <header className="navbar navbar-dark site-nav">
      <div className="container flex-wrap gap-2">
        <span className="navbar-brand brand mb-0">
          PundIt
        </span>
        <nav aria-label="Main">
          <ul className="nav nav-pills site-tabs">
            {TABS.map((t) => (
              <li className="nav-item" key={t.id}>
                <button className={`nav-link ${tab === t.id ? 'active' : ''}`}
                        aria-current={tab === t.id ? 'page' : undefined}
                        onClick={() => onTab(t.id)}>
                  {t.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="d-flex align-items-center gap-2 player">
          <label htmlFor="username" className="text-white-50 small mb-0 text-nowrap">Playing as</label>
          <input id="username" className="form-control form-control-sm" placeholder="Your name"
                 maxLength={30} value={username} onChange={(e) => onUsername(e.target.value)} />
        </div>
      </div>
    </header>
  )
}
