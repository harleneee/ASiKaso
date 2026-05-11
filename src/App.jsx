import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar';
import Splash from './pages/Splash';
import Login from './pages/Login';
import Home from './pages/Home';
import Category from './pages/Category';
import TaskWorkflow from './pages/TaskWorkflow';
import SavedGuides from './pages/SavedGuides';
import AdminDashboard from './pages/AdminDashboard';

function AppLayout() {
  const location = useLocation();
  // Pages that render their own full-screen chrome
  const hideTopBar = ['/', '/login'].includes(location.pathname) || location.pathname.startsWith('/task/');

  return (
    <div className="flex flex-col w-full h-full bg-teal-600 overflow-hidden">
      {!hideTopBar && <TopBar />}
      <div className={`flex-1 flex flex-col overflow-hidden ${!hideTopBar ? 'bg-white rounded-t-[2.5rem]' : ''}`}>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/category/:id" element={<Category />} />
          <Route path="/task/:id" element={<TaskWorkflow />} />
          <Route path="/saved" element={<SavedGuides />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppLayout />
    </Router>
  );
}
