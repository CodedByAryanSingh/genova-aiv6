import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import 'leaflet/dist/leaflet.css'
import './App.css'
import { AppProvider, useApp } from './context/AppContext'
import LandingPage from './pages/public/LandingPage'
import LoginPage from './pages/auth/LoginPage'
import { StudentDashboard, SubmitComplaint, StudentComplaints, TrackComplaint, SimpleStudentPage } from './pages/student/StudentPages'
import { StaffDashboard, StaffTasks, TaskDetails, StaffSimplePage } from './pages/staff/StaffPages'
import { AdminDashboard, AdminComplaints, AssignComplaints, AdminAnalytics, AdminMap, BrandingPage, AdminSimplePage } from './pages/admin/AdminPages'
import CampusMap from './components/maps/CampusMap'

function CampusMapSimple(){ const {complaints}=useApp(); return <CampusMap complaints={complaints} height="460px"/> }

export default function App(){
  return <AppProvider><BrowserRouter><Routes>
    <Route path="/" element={<LandingPage/>}/><Route path="/login/:role" element={<LoginPage/>}/>
    <Route path="/student" element={<StudentDashboard/>}/><Route path="/student/submit" element={<SubmitComplaint/>}/><Route path="/student/complaints" element={<StudentComplaints/>}/><Route path="/student/track" element={<TrackComplaint/>}/><Route path="/student/track/:id" element={<TrackComplaint/>}/><Route path="/student/map" element={<SimpleStudentPage title="Campus Map"><CampusMapSimple/></SimpleStudentPage>}/><Route path="/student/notifications" element={<SimpleStudentPage title="Notifications"/>}/><Route path="/student/feedback" element={<SimpleStudentPage title="Feedback"/>}/><Route path="/student/profile" element={<SimpleStudentPage title="Profile"/>}/><Route path="/student/security" element={<SimpleStudentPage title="Security Settings"/>}/>
    <Route path="/staff" element={<StaffDashboard/>}/><Route path="/staff/tasks" element={<StaffTasks/>}/><Route path="/staff/task/:id" element={<TaskDetails/>}/><Route path="/staff/map" element={<StaffSimplePage title="Campus Map"><CampusMapSimple/></StaffSimplePage>}/><Route path="/staff/notifications" element={<StaffSimplePage title="Notifications"/>}/><Route path="/staff/profile" element={<StaffSimplePage title="Profile"/>}/>
    <Route path="/admin" element={<AdminDashboard/>}/><Route path="/admin/complaints" element={<AdminComplaints/>}/><Route path="/admin/assign" element={<AssignComplaints/>}/><Route path="/admin/analytics" element={<AdminAnalytics/>}/><Route path="/admin/map" element={<AdminMap/>}/><Route path="/admin/branding" element={<BrandingPage/>}/><Route path="/admin/staff" element={<AdminSimplePage title="Staff Management"/>}/><Route path="/admin/students" element={<AdminSimplePage title="Student Management"/>}/><Route path="/admin/departments" element={<AdminSimplePage title="Departments"/>}/><Route path="/admin/categories" element={<AdminSimplePage title="Complaint Categories"/>}/><Route path="/admin/buildings" element={<AdminSimplePage title="Campus Buildings"/>}/><Route path="/admin/rooms" element={<AdminSimplePage title="Floors and Rooms"/>}/><Route path="/admin/notifications" element={<AdminSimplePage title="Notifications"/>}/><Route path="/admin/audit" element={<AdminSimplePage title="Audit Logs"/>}/><Route path="/admin/security" element={<AdminSimplePage title="Security Settings"/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></BrowserRouter></AppProvider>
}
