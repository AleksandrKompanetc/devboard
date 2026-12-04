export default function Header() {
  return (
    <header className='header'>
      <div>
        <p className='header-eyebrow'>WORKSPACE / OVERVIEW</p>
        <h1 className='header-title'>Dashboard</h1>
        <p className='header-subtitle'>Welcome back, John! Here is your workspace overview.</p>
      </div>
      <div className='header-actions'>
        <button
          className='header-icon__button'
          aria-label='Notifications'
        >
          ♧
        </button>

        <button
          className='header-new__button'
        >
          <span>+</span>
          New Project
        </button>
      </div>
    </header>
  )
}






// interface HeaderProps {
//   onNewProject: () => void
// }

// export default function Header({ onNewProject }: HeaderProps) {
//   return (
//     <header className='header'>
//       <div>
//         <p className='header__eyebrow'>WORKSPACE / OVERVIEW</p>
//         <h1 className='header__title'>Dashboard</h1>
//         <p className='header__subtitle'>Welcome Back!</p>
//       </div>

//       <div className='header__actions'>
//         <button
//           className='header__icon-button'
//           aria-label='Notifications'
//         >
//           ♧
//         </button>

//         <button
//           className='header__new-button'
//           onClick={onNewProject}
//         >
//           <span>+</span>
//           New Project
//         </button>
//       </div>
//     </header>
//   )
// }