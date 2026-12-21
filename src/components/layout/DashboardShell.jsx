import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Bell, ChevronLeft, LogOut, Menu, Search } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export default function DashboardShell({ title, nav, children }) {
  const [open, setOpen] = useState(false)
  const { role, setRole, notifications } = useApp()
  const navigate = useNavigate()
  const unread = notifications.filter(n => n.unread).length

  const logout = () => { setRole(''); navigate('/') }
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand"><div className="brand-mark">G</div><div><strong>GENOVA</strong><span>AI CAMPUS</span></div></div>
        <button className="sidebar-close" onClick={() => setOpen(false)} aria-label="Close navigation"><ChevronLeft size={18}/></button>
        <nav className="side-nav">
          {nav.map(item => <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)} className={({isActive}) => isActive ? 'active' : ''}><item.icon size={18}/><span>{item.label}</span>{item.badge && <b>{item.badge}</b>}</NavLink>)}
        </nav>
        <button className="logout" onClick={logout}><LogOut size={18}/> Sign out</button>
      </aside>
      {open && <button className="sidebar-backdrop" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="main-area">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu size={20}/></button>
          <div className="page-title"><span>{role ? role.charAt(0).toUpperCase()+role.slice(1) : 'Campus'} Workspace</span><strong>{title}</strong></div>
          <div className="top-actions">
            <label className="search-box"><Search size={16}/><input placeholder="Search" /></label>
            <button className="icon-btn" onClick={() => navigate(`/${role}/notifications`)} aria-label="Notifications"><Bell size={19}/>{unread > 0 && <i>{unread}</i>}</button>
            <button className="avatar" title="Profile">AS</button>
          </div>
        </header>
        <div className="content">{children}</div>
      </main>
    </div>
  )
}
