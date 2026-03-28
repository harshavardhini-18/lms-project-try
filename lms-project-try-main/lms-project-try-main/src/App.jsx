import { Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Courses from './pages/Courses'
import CourseDetail from './pages/CourseDetail'
import './App.css'

function PlaceholderPage({ title, subtitle }) {
  return (
    <section className="placeholderPage">
      <p className="eyebrow">LMS Platform</p>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </section>
  )
}

function App() {
  return (
    <div className="appShell">
      <Navbar />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <PlaceholderPage
                title="Welcome to LMS Learning"
                subtitle="Explore curated courses, build skills faster, and earn certifications at your pace."
              />
            }
          />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route
            path="/career"
            element={
              <PlaceholderPage
                title="Career Tracks"
                subtitle="Career roadmap modules are coming soon with mentor-led paths and interview prep."
              />
            }
          />
          <Route
            path="/profile"
            element={
              <PlaceholderPage
                title="Your Profile"
                subtitle="Track your progress, certificates, and recommended next courses here."
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
