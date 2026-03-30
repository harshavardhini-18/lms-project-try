
import React, { useState, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import styles from './Navbar.module.css';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Courses', path: '/courses' },
  { label: 'Career', path: '/career' },
  { label: 'Profile', path: '/profile' },
];

function Navbar() {
  const location = useLocation();
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const menuRefs = useRef([]);

  // Find active index
  const activeIdx = navItems.findIndex(item =>
    item.path === '/' ? location.pathname === '/' : location.pathname.startsWith(item.path)
  );

  // Underline position logic
  const underlineIdx = hoveredIdx !== null ? hoveredIdx : activeIdx;

  // Dropdown handlers
  const handleProfileClick = () => setDropdownOpen(v => !v);
  const handleProfileBlur = (e) => {
    // Close dropdown if focus leaves
    if (!e.currentTarget.contains(e.relatedTarget)) setDropdownOpen(false);
  };

  return (
    <header className={styles.wrapper}>
      <nav className={styles.navbar}>
        <div className={styles.brand}>
          <span className={styles.brandText}>Better Tomorrow</span>
        </div>

        <div className={styles.menuWrap}>
          <ul className={styles.menu}>
            {navItems.map((item, idx) => (
              <li key={item.path} ref={el => menuRefs.current[idx] = el}>
                <NavLink
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `${styles.link} ${isActive ? styles.active : ''}`
                  }
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          {/* Animated underline */}
          <Underline menuRefs={menuRefs} idx={underlineIdx} />
        </div>

        <div className={styles.actions}>
          <button type="button" className={styles.iconButton} aria-label="Notifications">
            <span className={styles.bellWrap}>
              <span className={styles.bellIcon}>🔔</span>
              <span className={styles.notifDot} />
            </span>
          </button>
          <div
            className={styles.profileWrap}
            tabIndex={0}
            onBlur={handleProfileBlur}
          >
            <button
              type="button"
              className={styles.userChip}
              aria-label="User profile"
              onClick={handleProfileClick}
              tabIndex={-1}
            >
              <span className={styles.userAvatar}>A</span>
              <span className={styles.userCaret}>▾</span>
            </button>
            {dropdownOpen && (
              <div className={styles.profileDropdown}>
                <div className={styles.profileDropdownItem}>My Profile</div>
                <div className={styles.profileDropdownItem}>My Courses</div>
                <div className={styles.profileDropdownItem}>Settings</div>
                <div className={styles.profileDropdownDivider} />
                <div className={styles.profileDropdownItem}>Logout</div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}

// Animated underline component
function Underline({ menuRefs, idx }) {
  const [style, setStyle] = useState({ opacity: 0 });
  // Animate underline position
  React.useLayoutEffect(() => {
    const el = menuRefs.current[idx];
    if (el) {
      const rect = el.getBoundingClientRect();
      const parentRect = el.parentNode.getBoundingClientRect();
      setStyle({
        left: rect.left - parentRect.left + 'px',
        width: rect.width + 'px',
        opacity: 1,
      });
    } else {
      setStyle({ opacity: 0 });
    }
  }, [idx, menuRefs]);
  return <div className={styles.underline} style={style} />;
}

export default Navbar;
