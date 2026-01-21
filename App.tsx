
import React from 'react';
// Correct named imports for React Router v6
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AISchoolAssistant from './components/AISchoolAssistant';
import Home from './pages/Home';
import About from './pages/About';
import Admissions from './pages/Admissions';
import Library from './pages/Library';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Login from './pages/Login';
import StudentPortal from './pages/Portals/StudentPortal';
import TeacherPortal from './pages/Portals/TeacherPortal';
import AdminPortal from './pages/Portals/AdminPortal';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const isPortal = location.pathname.startsWith('/portal');
  const isLogin = location.pathname === '/login';

  return (
    <div className="flex flex-col min-h-screen">
      {!isPortal && !isLogin && <Navbar />}
      <main className="flex-grow">
        {children}
      </main>
      {!isPortal && !isLogin && <Footer />}
      {!isPortal && <AISchoolAssistant />}
    </div>
  );
};

function App() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/admissions" element={<Admissions />} />
          <Route path="/library" element={<Library />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/portal/student" element={<StudentPortal />} />
          <Route path="/portal/teacher" element={<TeacherPortal />} />
          <Route path="/portal/admin" element={<AdminPortal />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
}

export default App;
