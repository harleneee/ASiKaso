import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, Users, FileText, ClipboardList, FileCheck, FileBarChart, Bell, Settings, LogOut } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return null;

  const adminLinks = [
    { name: 'Dashboard', path: '/admin', icon: <LayoutDashboard size={20} /> },
    { name: 'PWD Profiles', path: '/admin/profiles', icon: <Users size={20} /> },
    { name: 'Requirements Verify', path: '/admin/verify', icon: <FileCheck size={20} /> },
    { name: 'Reports', path: '/admin/reports', icon: <FileBarChart size={20} /> },
    { name: 'Announcements', path: '/admin/announcements', icon: <Bell size={20} /> },
    { name: 'User Management', path: '/admin/users', icon: <Settings size={20} /> },
  ];

  const pwdLinks = [
    { name: 'My Profile', path: '/profile', icon: <Users size={20} /> },
    { name: 'Digital Forms', path: '/forms', icon: <FileText size={20} /> },
    { name: 'Track Application', path: '/track', icon: <ClipboardList size={20} /> },
    { name: 'Announcements', path: '/announcements', icon: <Bell size={20} /> },
  ];

  const links = user.role === 'admin' || user.role === 'staff' ? adminLinks : pwdLinks;

  return (
    <div className="sidebar no-print">
      <div className="sidebar-header">
        <h2 className="text-inverse">Abot-Kamay</h2>
        <p className="text-inverse text-sm opacity-80">{user.role.toUpperCase()}</p>
      </div>
      <nav className="sidebar-nav">
        {links.map(link => (
          <Link 
            key={link.path} 
            to={link.path} 
            className={`sidebar-link ${location.pathname.startsWith(link.path) && link.path !== '/' ? 'active' : ''} ${(location.pathname === '/' && link.path === '/') ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.name}</span>
          </Link>
        ))}
        <button onClick={logout} className="sidebar-link mt-auto logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
