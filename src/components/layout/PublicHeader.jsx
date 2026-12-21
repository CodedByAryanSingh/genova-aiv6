import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PublicHeader() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <header className="public-nav">
        <Link to="/" className="public-brand" aria-label="GENOVA AI home">
          <div className="brand-mark">G</div>
          <div><strong>GENOVA</strong><span>AI CAMPUS</span></div>
        </Link>
        <nav aria-label="Primary navigation">
          <a href="#campus">Campus</a>
          <a href="#services">Services</a>
          <a href="#gallery">Gallery</a>
        </nav>
        <div className="public-login-links">
          <Link to="/login/student">Student Portal</Link>
          <Link to="/login/staff">Staff Portal</Link>
          <Link className="primary" to="/login/admin">Admin Portal</Link>
        </div>
        <button className="mobile-menu-btn" type="button" aria-expanded={open} aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(value => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>
      {open && <nav className="public-mobile-panel" aria-label="Mobile navigation">
        <a href="#campus" onClick={() => setOpen(false)}>Campus</a>
        <a href="#services" onClick={() => setOpen(false)}>Services</a>
        <a href="#gallery" onClick={() => setOpen(false)}>Gallery</a>
        <Link to="/login/student" onClick={() => setOpen(false)}>Student Portal</Link>
        <Link to="/login/staff" onClick={() => setOpen(false)}>Staff Portal</Link>
        <Link to="/login/admin" onClick={() => setOpen(false)}>Admin Portal</Link>
      </nav>}
    </>
  )
}
