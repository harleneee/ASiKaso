import React from 'react';
import { Link } from 'react-router-dom';
import PublicNavbar from '../components/PublicNavbar';
import { ShieldCheck, FileText, ClipboardList } from 'lucide-react';
import './LandingPage.css';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <PublicNavbar />
      
      <main className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Abot-Kamay PWD Services</h1>
            <p className="hero-subtitle">
              A digital barangay system for managing PWD records, assistance applications, certifications, and form generation.
            </p>
            
            <div className="hero-actions">
              <Link to="/login" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Login to Dashboard</Link>
              <Link to="/register" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Register Now</Link>
              <Link to="/track" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>Check Application Status</Link>
            </div>
          </div>
        </div>
      </main>

      <section className="features-section container">
        <div className="grid grid-cols-3 gap-xl">
          <div className="card text-center flex-col items-center gap-sm">
            <div className="icon-wrapper"><ShieldCheck size={40} className="text-primary" /></div>
            <h3>Secure Records</h3>
            <p className="text-muted">Easily manage and view PWD profiles in a secure digital registry.</p>
          </div>
          <div className="card text-center flex-col items-center gap-sm">
            <div className="icon-wrapper"><FileText size={40} className="text-secondary" /></div>
            <h3>Digital Forms</h3>
            <p className="text-muted">Fill and generate Burial Assistance, DOH PRPWD, and Certifications digitally.</p>
          </div>
          <div className="card text-center flex-col items-center gap-sm">
            <div className="icon-wrapper"><ClipboardList size={40} className="text-accent" /></div>
            <h3>Real-time Tracking</h3>
            <p className="text-muted">Track the status of your applications and documents instantly.</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container text-center text-muted">
          <p>&copy; {new Date().getFullYear()} Abot-Kamay Barangay PWD System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
