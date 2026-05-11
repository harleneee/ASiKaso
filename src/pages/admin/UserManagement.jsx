import React, { useState, useEffect } from 'react';
import { db } from '../../lib/db';
import { Shield, ShieldAlert, User, Trash2 } from 'lucide-react';

const UserManagement = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    setUsers(db.getUsers());
  };

  const handleRoleChange = (userId, newRole) => {
    const updatedUsers = users.map(u => u.id === userId ? { ...u, role: newRole } : u);
    // Directly updating localStorage for this mock example
    localStorage.setItem('abot_kamay_users', JSON.stringify(updatedUsers));
    loadUsers();
  };

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      const updatedUsers = users.filter(u => u.id !== userId);
      localStorage.setItem('abot_kamay_users', JSON.stringify(updatedUsers));
      loadUsers();
    }
  };

  return (
    <div>
      <h2 className="mb-lg">User Management</h2>
      <p className="text-muted mb-lg">Manage system access, roles, and accounts.</p>

      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Username</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id}>
                  <td className="font-medium">{u.name}</td>
                  <td>{u.username}</td>
                  <td>
                    <div className="flex items-center gap-xs">
                      {u.role === 'admin' && <Shield size={16} className="text-primary" />}
                      {u.role === 'staff' && <ShieldAlert size={16} className="text-secondary" />}
                      {u.role === 'pwd' && <User size={16} className="text-muted" />}
                      <span className="capitalize">{u.role}</span>
                    </div>
                  </td>
                  <td>
                    <div className="flex gap-sm items-center">
                      <select 
                        className="form-select text-sm p-sm" 
                        value={u.role}
                        onChange={(e) => handleRoleChange(u.id, e.target.value)}
                        style={{ padding: '0.25rem', width: 'auto' }}
                      >
                        <option value="pwd">PWD / Claimant</option>
                        <option value="staff">Staff</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }} onClick={() => handleDelete(u.id)}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserManagement;
