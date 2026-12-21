import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Breadcrumbs({ items=[] }) {
  return <nav className="breadcrumbs" aria-label="Breadcrumb">
    {items.map((item, index) => <span key={`${item.label}-${index}`}>
      {item.to && index < items.length - 1 ? <Link to={item.to}>{item.label}</Link> : item.label}
      {index < items.length - 1 && <ChevronRight size={12} />}
    </span>)}
  </nav>
}
