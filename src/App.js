import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import AboutPage from './components/AboutPage';
import Vision from './components/Vision';
import EventsPage from './components/EventsPage';
import Publications from './components/Publications';
import FacultyPage from './components/FacultyPage';
import ProfessorProfile from './components/ProfessorProfile';
import ContactPage from './components/ContactPage';
import AdminDashboard from './components/AdminDashboard';
import ApiTest from './components/ApiTest';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider } from './contexts/AuthContext';
import { FaFacebookF, FaYoutube, FaInstagram, FaLinkedinIn } from 'react-icons/fa';

function HomePage() {
  return (
    <>
      {/* Social Media Icons */}
      <div className="social-media-icons">
        <a href="https://facebook.com" className="social-icon facebook">
          <FaFacebookF />
        </a>
        <a href="https://youtube.com" className="social-icon youtube">
          <FaYoutube />
        </a>
        <a href="https://instagram.com" className="social-icon instagram">
          <FaInstagram />
        </a>
        <a href="https://linkedin.com" className="social-icon linkedin">
          <FaLinkedinIn />
        </a>
      </div>
      
      <Header />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/vision" element={<Vision />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/publications" element={<Publications />} />
            <Route path="/faculty" element={<FacultyPage />} />
            <Route path="/professor/:id" element={<ProfessorProfile />} />
            <Route path="/professor/:id/:name" element={<ProfessorProfile />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute requireAdmin={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route path="/test" element={<ApiTest />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
