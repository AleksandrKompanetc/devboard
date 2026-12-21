function DashboardHeader() {
  const today = new Intl.DateTimeFormat('ru-RU', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date())

  return (
    <header className="header">
      <div>
        <p className="header__eyebrow">{today}</p>
        <h1 className="header__title">Обзор проектов</h1>
        <p className="header__subtitle">
          Следите за своими идеями и отмечайте каждый новый результат.
        </p>
      </div>
      <div className="header__actions">
        <a className="header__new-button" href="#projects">
          Все проекты <span aria-hidden="true">→</span>
        </a>
      </div>
    </header>
  )
}

export default DashboardHeader