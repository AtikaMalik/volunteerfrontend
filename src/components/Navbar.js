import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function useOnClickOutside(refs, handler) {
  useEffect(() => {
    function handle(e) {
      const isInside = refs.some(r => r.current && r.current.contains(e.target));
      if (!isInside) handler(e);
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, [refs, handler]);
}

function Navbar({ role, pageTitle, orgName, orgInitials, collapsed, onToggleSidebar, showSearch = true }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  // sample alerts; in real app these would come from props or API
  const [alerts] = useState([
    { id: 1, type: 'volunteer', text: '3 new volunteer signups', time: '2h' },
    { id: 2, type: 'event', text: 'Event "Park Cleanup" starts tomorrow', time: '1d' },
  ]);

  const notifRef = useRef(null);
  const profileRef = useRef(null);
  const mobileRef = useRef(null);
  useOnClickOutside([notifRef, profileRef, mobileRef], () => { setNotifOpen(false); setProfileOpen(false); setMobileMenuOpen(false); });

  // keyboard: close on Escape
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') {
        setNotifOpen(false);
        setProfileOpen(false);
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Top Navigation">
      <div className="navbar-left">
        <button
          className="sidebar-toggle"
          onClick={onToggleSidebar}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? '»' : '☰'}
        </button>

        <div className="navbar-title">
          <div className="org-name">{orgName || 'Volunteer Coordination App'}</div>
          {pageTitle && <div className="page-title">{pageTitle}</div>}
        </div>
      </div>

      <div className="navbar-center">
        {showSearch && (
          <div className="search-wrap">
            <label htmlFor="nav-search" className="visually-hidden">Search events or volunteers</label>
            <input
              id="nav-search"
              className="nav-search"
              placeholder="Search events or volunteers..."
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        )}
      </div>

      <div className="navbar-right">
        <div className="nav-actions">
          <div className="notif" ref={notifRef}>
            <button
              className="icon-btn"
              aria-haspopup="true"
              aria-expanded={notifOpen}
              aria-label="Notifications"
              onClick={() => setNotifOpen(s => !s)}
            >
              {/* bell svg */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M15 17H9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 22c1.1 0 2-.9 2-2H10c0 1.1.9 2 2 2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M18 8a6 6 0 10-12 0c0 7-3 7-3 7h18s-3 0-3-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="badge" aria-hidden>{alerts.length}</span>
            </button>

            {notifOpen && (
              <div className="dropdown notif-dropdown" role="menu" aria-label="Notifications list">
                <div className="dropdown-header">Recent alerts</div>
                <ul>
                  {alerts.map(a => (
                    <li key={a.id} className="dropdown-item" role="menuitem" tabIndex={0}>{a.text} <span className="muted">· {a.time}</span></li>
                  ))}
                </ul>
                <div className="dropdown-footer"><Link to="#">View all</Link></div>
              </div>
            )}
          </div>

          <div className="profile" ref={profileRef}>
            <button
              className="profile-btn"
              onClick={() => setProfileOpen(s => !s)}
              aria-haspopup="true"
              aria-expanded={profileOpen}
              aria-label="Profile menu"
            >
              <div className="avatar">{orgInitials || 'VC'}</div>
            </button>

            {profileOpen && (
              <div className="dropdown profile-dropdown" role="menu" aria-label="Profile menu">
                <Link to="#" className="dropdown-item" role="menuitem" tabIndex={0}>Profile</Link>
                <Link to="#" className="dropdown-item" role="menuitem" tabIndex={0}>Settings</Link>
                <Link to="/" className="dropdown-item" role="menuitem" tabIndex={0}>Logout</Link>
              </div>
            )}
          </div>
        </div>

        {/* mobile hamburger (for small screens) */}
        <div className="mobile-hamburger" ref={mobileRef}>
          <button
            className="icon-btn"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(s => !s)}
          >
            ☰
          </button>
          {mobileMenuOpen && (
            <div className="mobile-menu" role="menu">
              <Link to={role === 'user' || role === 'volunteer' ? '/VolunteerDashboard' : `/${role}-dashboard`} className="mobile-item">Dashboard</Link>
              {role === 'organization' && <Link to="#" className="mobile-item">Create Event</Link>}
              {role === 'organization' && <Link to="#" className="mobile-item">Volunteers</Link>}
              <Link to="#" className="mobile-item">Profile</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
