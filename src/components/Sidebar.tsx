const navigation = [
  { label: 'Обзор', icon: '▦', href: '#overview', active: true },
  { label: 'Проекты', icon: '◫', href: '#projects', active: false },
]

function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Боковая панель">
      <a className="sidebar__logo" href="#overview" aria-label="DevBoard — обзор">
        <span className="sidebar__logo-icon" aria-hidden="true">D</span>
        <span>devboard</span>
      </a>

      <p className="sidebar__section-title">РАБОЧЕЕ ПРОСТРАНСТВО</p>
      <nav className="sidebar__navigation" aria-label="Основная навигация">
        {navigation.map((item) => (
          <a
            className={`sidebar__link${item.active ? ' sidebar__link--active' : ''}`}
            href={item.href}
            key={item.label}
            aria-current={item.active ? 'page' : undefined}
          >
            <span className="sidebar__icon" aria-hidden="true">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar__bottom">
        <span className="sidebar__avatar" aria-hidden="true">АК</span>
        <div>
          <p className="sidebar__user-name">Алексей Ковалёв</p>
          <p className="sidebar__user-role">Личный аккаунт</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar