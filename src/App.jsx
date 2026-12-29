import { Routes, Route, Link, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Seo from './components/Seo.jsx'
import { useAuth, dashboardPath } from './context/AuthContext.jsx'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import ChallengeDetails from './pages/ChallengeDetails.jsx'
import PublicPassport from './pages/PublicPassport.jsx'
import { ForStudents, ForColleges, ForOrganizations } from './pages/Audience.jsx'
import About from './pages/info/About.jsx'
import HowItWorks from './pages/info/HowItWorks.jsx'
import FAQ from './pages/info/FAQ.jsx'
import Contact from './pages/info/Contact.jsx'
import { Privacy, Terms } from './pages/info/Legal.jsx'
import Certificate from './pages/Certificate.jsx'
import Verify from './pages/Verify.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import ForgotPassword from './pages/ForgotPassword.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import DashboardLayout from './pages/dashboard/DashboardLayout.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import Settings from './pages/dashboard/Settings.jsx'
import StudentProfile from './pages/dashboard/StudentProfile.jsx'
import MyApplications from './pages/dashboard/MyApplications.jsx'
import StudentProjects from './pages/dashboard/StudentProjects.jsx'
import Workspace from './pages/dashboard/Workspace.jsx'
import StudentFeedback from './pages/dashboard/StudentFeedback.jsx'
import Passport from './pages/dashboard/Passport.jsx'
import Achievements from './pages/dashboard/Achievements.jsx'
import OrgProfile from './pages/dashboard/OrgProfile.jsx'
import ChallengeForm from './pages/dashboard/ChallengeForm.jsx'
import ManageChallenges from './pages/dashboard/ManageChallenges.jsx'
import OrgApplications from './pages/dashboard/OrgApplications.jsx'
import OrgSubmissions from './pages/dashboard/OrgSubmissions.jsx'
import InstProfile from './pages/dashboard/InstProfile.jsx'
import InstStudents from './pages/dashboard/InstStudents.jsx'
import InstMonitoring from './pages/dashboard/InstMonitoring.jsx'
import InstMentors from './pages/dashboard/InstMentors.jsx'
import InstAnalytics from './pages/dashboard/InstAnalytics.jsx'
import { AdminOverview, AdminAnalytics, AdminUsers, AdminVerification, AdminModeration, AdminReports, AdminCategories } from './pages/dashboard/AdminPages.jsx'

function DashboardRedirect() {
  const { loading, session, profile, isAdmin } = useAuth()
  if (loading) return <p className="container-page py-24 text-center text-muted">Loading…</p>
  if (!session) return <Navigate to="/login" replace />
  return <Navigate to={dashboardPath(profile, isAdmin)} replace />
}

const guard = (role) => <ProtectedRoute role={role}><DashboardLayout role={role} /></ProtectedRoute>

export default function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
      <Navbar />
      <main id="main" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/challenges" element={<Explore />} />
          <Route path="/challenges/:id" element={<ChallengeDetails />} />
          <Route path="/passport/:slug" element={<PublicPassport />} />
          <Route path="/verify/:id" element={<Verify />} />
          <Route path="/certificate/:id" element={<ProtectedRoute role="student"><Certificate /></ProtectedRoute>} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/students" element={<ForStudents />} />
          <Route path="/colleges" element={<ForColleges />} />
          <Route path="/organizations" element={<ForOrganizations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/dashboard" element={<DashboardRedirect />} />

          <Route path="/student" element={guard('student')}>
            <Route index element={<Overview role="student" />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="applications" element={<MyApplications />} />
            <Route path="projects" element={<StudentProjects />} />
            <Route path="projects/:challengeId" element={<Workspace />} />
            <Route path="feedback" element={<StudentFeedback />} />
            <Route path="passport" element={<Passport />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/organization" element={guard('organization')}>
            <Route index element={<Overview role="organization" />} />
            <Route path="profile" element={<OrgProfile />} />
            <Route path="challenges" element={<ManageChallenges />} />
            <Route path="challenges/new" element={<ChallengeForm />} />
            <Route path="challenges/:id/edit" element={<ChallengeForm />} />
            <Route path="applications" element={<OrgApplications />} />
            <Route path="submissions" element={<OrgSubmissions />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/institution" element={guard('institution')}>
            <Route index element={<Overview role="institution" />} />
            <Route path="profile" element={<InstProfile />} />
            <Route path="students" element={<InstStudents />} />
            <Route path="monitoring" element={<InstMonitoring />} />
            <Route path="mentors" element={<InstMentors />} />
            <Route path="analytics" element={<InstAnalytics />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="/admin" element={guard('admin')}>
            <Route index element={<AdminOverview />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="verification" element={<AdminVerification />} />
            <Route path="moderation" element={<AdminModeration />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="analytics" element={<AdminAnalytics />} />
          </Route>

          <Route path="*" element={
            <div className="container-page py-24 text-center">
              <Seo title="Page not found | SkillBridge" />
              <h1 className="text-3xl font-bold">Page not found</h1>
              <p className="mt-2 text-muted">That address doesn't exist.</p>
              <Link to="/" className="btn-primary mt-6">Back to home</Link>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
