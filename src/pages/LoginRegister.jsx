import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/db';
import PublicNavbar from '../components/PublicNavbar';
import { LogIn, UserPlus } from 'lucide-react';

const LoginRegister = ({ isRegister = false }) => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    name: '',
    contactNumber: '',
    address: '',
    role: 'pwd' // default role
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isRegister) {
      if (!formData.username || !formData.password || !formData.name) {
        setError('Please fill in all required fields.');
        return;
      }
      
      const users = db.getUsers();
      if (users.find(u => u.username === formData.username)) {
        setError('Username already exists.');
        return;
      }

      db.addUser(formData);
      login(formData.username, formData.password);
      navigate(formData.role === 'admin' || formData.role === 'staff' ? '/admin' : '/profile');
    } else {
      const success = login(formData.username, formData.password);
      if (success) {
        const users = db.getUsers();
        const user = users.find(u => u.username === formData.username);
        navigate(user.role === 'admin' || user.role === 'staff' ? '/admin' : '/profile');
      } else {
        setError('Invalid username or password.');
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-main">
      <PublicNavbar />
      
      <div className="flex-1 flex justify-center items-center p-md">
        <div className="card" style={{ maxWidth: '400px', width: '100%' }}>
          <div className="text-center mb-lg">
            {isRegister ? <UserPlus size={48} className="text-secondary mx-auto mb-sm" /> : <LogIn size={48} className="text-primary mx-auto mb-sm" />}
            <h2>{isRegister ? 'Register Account' : 'Welcome Back'}</h2>
            <p className="text-muted">{isRegister ? 'Create an account to access PWD services' : 'Login to your Abot-Kamay dashboard'}</p>
          </div>

          {error && <div className="mb-md p-sm bg-error text-inverse rounded text-sm text-center" style={{ backgroundColor: 'var(--error)' }}>{error}</div>}

          <form onSubmit={handleSubmit}>
            {isRegister && (
              <>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input type="text" name="name" className="form-input" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Number</label>
                  <input type="text" name="contactNumber" className="form-input" value={formData.contactNumber} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Address</label>
                  <input type="text" name="address" className="form-input" value={formData.address} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Role</label>
                  <select name="role" className="form-select" value={formData.role} onChange={handleChange}>
                    <option value="pwd">PWD Member / Claimant</option>
                    <option value="staff">Barangay Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Username *</label>
              <input type="text" name="username" className="form-input" value={formData.username} onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password *</label>
              <input type="password" name="password" className="form-input" value={formData.password} onChange={handleChange} required />
            </div>

            <button type="submit" className="btn btn-primary w-full mt-md" style={{ width: '100%' }}>
              {isRegister ? 'Register' : 'Login'}
            </button>
          </form>

          <div className="text-center mt-md text-sm">
            {isRegister ? (
              <p>Already have an account? <Link to="/login" className="font-medium text-primary">Login here</Link></p>
            ) : (
              <p>Don't have an account? <Link to="/register" className="font-medium text-primary">Register here</Link></p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginRegister;
