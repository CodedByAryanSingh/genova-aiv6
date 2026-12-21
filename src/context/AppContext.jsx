import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const AppContext = createContext(null)

export const defaultTheme = {
  heading: 'A smarter campus begins with every report.',
  subtitle: 'Report, track, and resolve campus maintenance issues with one connected operations platform.',
  accent: '#233B5D',
  background: '#F4F6F8',
  overlay: 58,
  position: 'center',
  fit: 'cover',
  heroImage: '',
}

const initialComplaints = [
  { id:'CMP-1048', title:'Ceiling fan is not working', description:'The fan above the third bench is making noise and is not rotating.', category:'Electrical', priority:'High', building:'Science Block', room:'S-302', status:'In Progress', submitted:'2026-12-18', department:'Electrical', staff:'Rahul Mehta', location:[28.6139,77.2090], photos:[] },
  { id:'CMP-1047', title:'Washroom water leakage', description:'Continuous water leakage near the west washroom entrance.', category:'Plumbing', priority:'Critical', building:'Main Academic', room:'Ground Floor', status:'Assigned', submitted:'2026-12-17', department:'Plumbing', staff:'Anita Das', location:[28.6144,77.2096], photos:[] },
  { id:'CMP-1043', title:'Projector display flickering', description:'The classroom projector flickers after 10 minutes of use.', category:'Classroom', priority:'Medium', building:'Central Library', room:'C-210', status:'Resolved', submitted:'2026-12-15', department:'AV Systems', staff:'Vikram Singh', location:[28.6134,77.2084], photos:[] },
  { id:'CMP-1039', title:'Library chair damaged', description:'Two chairs have broken legs and need replacement.', category:'Furniture', priority:'Low', building:'Central Library', room:'Reading Hall', status:'Under Review', submitted:'2026-12-12', department:'Furniture', staff:'Unassigned', location:[28.6132,77.2087], photos:[] },
]

export function AppProvider({ children }) {
  const [complaints, setComplaints] = useState(() => JSON.parse(localStorage.getItem('genova-complaints') || 'null') || initialComplaints)
  const [theme, setTheme] = useState(() => JSON.parse(localStorage.getItem('genova-theme') || 'null') || defaultTheme)
  const [role, setRole] = useState(() => localStorage.getItem('genova-role') || '')
  const [notifications, setNotifications] = useState([
    { id:1, title:'Task assigned', text:'CMP-1048 was assigned to Electrical team.', time:'12 min ago', unread:true },
    { id:2, title:'Status updated', text:'CMP-1043 is marked as resolved.', time:'2 hours ago', unread:true },
    { id:3, title:'New campus notice', text:'Generator maintenance will begin Sunday at 9 AM.', time:'Yesterday', unread:false },
  ])

  useEffect(() => localStorage.setItem('genova-complaints', JSON.stringify(complaints)), [complaints])
  useEffect(() => localStorage.setItem('genova-theme', JSON.stringify(theme)), [theme])
  useEffect(() => { role ? localStorage.setItem('genova-role', role) : localStorage.removeItem('genova-role') }, [role])

  const addComplaint = (complaint) => {
    const next = { ...complaint, id:`CMP-${1049 + complaints.length}`, status:'Submitted', submitted:new Date().toISOString().slice(0,10), department:'Pending Assignment', staff:'Unassigned', photos:complaint.photos || [] }
    setComplaints(current => [next, ...current])
    return next
  }
  const updateComplaint = (id, patch) => setComplaints(current => current.map(item => item.id === id ? { ...item, ...patch } : item))
  const value = useMemo(() => ({ complaints, addComplaint, updateComplaint, theme, setTheme, role, setRole, notifications, setNotifications }), [complaints, theme, role, notifications])
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export const useApp = () => useContext(AppContext)
