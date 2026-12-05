import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import DepartmentsSection from './components/DepartmentsSection';
import TrainingSection from './components/TrainingSection';
import AdmissionCalculator from './components/AdmissionCalculator';
import EntlaqaSection from './components/EntlaqaSection';
import NewsSection from './components/NewsSection';
import CareersSection from './components/CareersSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

// Full Dedicated Pages
import AboutPage from './pages/AboutPage';
import DepartmentsPage from './pages/DepartmentsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import TrainingPage from './pages/TrainingPage';
import EntlaqaPage from './pages/EntlaqaPage';
import JobFairPage from './pages/JobFairPage';
import NewsPage from './pages/NewsPage';
import ProjectsHubPage from './pages/ProjectsHubPage';
import LibraryPage from './pages/LibraryPage';
import VerifyDocumentPage from './pages/VerifyDocumentPage';
import AttendanceAndLeavesPage from './pages/AttendanceAndLeavesPage';

// Portals & Modals
import StudentPortal from './components/StudentPortal';
import StaffPortal from './components/StaffPortal';
import AdminPanel from './components/AdminPanel';
import AuthModal from './components/AuthModal';

export default function App() {
  // Views: 'home', 'about', 'departments', 'admissions', 'training', 'entlaqa', 'job-fair', 'news', 'student', 'staff', 'admin'
  const [currentView, setCurrentView] = useState('home');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [studentProfile, setStudentProfile] = useState(null);
  const [preselectedDeptId, setPreselectedDeptId] = useState(1);

  // Restore saved session if any
  useEffect(() => {
    const savedUser = localStorage.getItem('hti_user');
    const savedStudent = localStorage.getItem('hti_student');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
        if (savedStudent) setStudentProfile(JSON.parse(savedStudent));
      } catch (e) {}
    }
  }, []);

  const handleLoginSuccess = (userData, studentData, token) => {
    setUser(userData);
    setStudentProfile(studentData);
    localStorage.setItem('hti_user', JSON.stringify(userData));
    if (studentData) localStorage.setItem('hti_student', JSON.stringify(studentData));
    if (token) localStorage.setItem('hti_token', token);

    if (userData.role === 'admin') {
      setCurrentView('admin');
    } else if (userData.role === 'staff') {
      setCurrentView('staff');
    } else {
      setCurrentView('student');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    setStudentProfile(null);
    localStorage.removeItem('hti_user');
    localStorage.removeItem('hti_student');
    localStorage.removeItem('hti_token');
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view) => {
    if (view === 'contact') {
      if (currentView !== 'home') {
        setCurrentView('home');
        setTimeout(() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }

    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectDeptForAdmission = (deptId) => {
    setPreselectedDeptId(deptId);
    setCurrentView('admissions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isPortalView = currentView === 'student' || currentView === 'staff' || currentView === 'admin';

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-cairo antialiased selection:bg-[#0a2540] selection:text-white">
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        user={user}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* Main Content Area */}
      <main className="grow">
        {/* 1. Home Page */}
        {currentView === 'home' && (
          <>
            <Hero
              onApplyClick={() => handleNavigate('admissions')}
              onCalcClick={() => handleNavigate('admissions')}
            />
            <AboutSection />
            <DepartmentsSection onSelectDeptForAdmission={handleSelectDeptForAdmission} />
            <TrainingSection />
            <AdmissionCalculator preselectedDeptId={preselectedDeptId} />
            <EntlaqaSection onContactClick={() => handleNavigate('entlaqa')} />
            <NewsSection />
            <CareersSection />
            <ContactSection />
          </>
        )}

        {/* 2. Full Dedicated About Page */}
        {currentView === 'about' && (
          <AboutPage 
            onBackToHome={() => handleNavigate('home')} 
            onApplyClick={() => handleNavigate('admissions')}
          />
        )}

        {/* 3. Full Dedicated Departments & Curriculums Page */}
        {currentView === 'departments' && (
          <DepartmentsPage 
            onBackToHome={() => handleNavigate('home')} 
            onApplyForDept={handleSelectDeptForAdmission}
          />
        )}

        {/* 4. Full Dedicated Admissions Guide & Tuition Page */}
        {currentView === 'admissions' && (
          <AdmissionsPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 5. Full Dedicated Training Center Catalog Page */}
        {currentView === 'training' && (
          <TrainingPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 6. Full Dedicated Entlaqa Innovation Competition Page */}
        {currentView === 'entlaqa' && (
          <EntlaqaPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 7. Full Dedicated Job Fair & Partnerships Page */}
        {currentView === 'job-fair' && (
          <JobFairPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 8. Full Dedicated Media & News Archive Page */}
        {currentView === 'news' && (
          <NewsPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 9. Full Dedicated Graduation & Innovation Projects Hub */}
        {currentView === 'projects' && (
          <ProjectsHubPage 
            onBackToHome={() => handleNavigate('home')} 
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {/* 10. Dedicated E-Library & Academic Courseware Page */}
        {currentView === 'library' && (
          <LibraryPage 
            onBackToHome={() => handleNavigate('home')} 
            onOpenAuth={() => setAuthModalOpen(true)}
          />
        )}

        {/* 11. Dedicated Official Document Verification Portal */}
        {currentView === 'verify' && (
          <VerifyDocumentPage 
            onBackToHome={() => handleNavigate('home')} 
          />
        )}

        {/* 12. Smart Attendance & Leaves Management (QR Code + Control) */}
        {currentView === 'attendance' && (
          <AttendanceAndLeavesPage
            user={user}
            onNavigate={handleNavigate}
          />
        )}

        {/* 12. Interactive Student Portal */}
        {currentView === 'student' && (
          <StudentPortal
            user={user}
            studentProfile={studentProfile}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {/* 10. Complete Staff & Faculty Portal */}
        {currentView === 'staff' && (
          <StaffPortal
            user={user}
            onBackToHome={() => handleNavigate('home')}
          />
        )}

        {/* 11. Complete Admin Management ERP Panel */}
        {currentView === 'admin' && (
          <AdminPanel
            user={user}
            onBackToHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Institutional Footer (rendered on all public pages) */}
      {!isPortalView && (
        <Footer onNavClick={handleNavigate} />
      )}

      {/* Authentication Modal (Student / Admin) */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
