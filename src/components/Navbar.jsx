import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Courses', path: '/courses' },
  { label: 'Career', path: '/career' },
  { label: 'Profile', path: '/profile' },
]

function Navbar() {
  return (
    <header className={styles.wrapper}>
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <span className={styles.brandDot} aria-hidden="true" />
         BT
        </div>

        <ul className={styles.menu}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `${styles.link} ${isActive ? styles.active : ''}`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default Navbar
