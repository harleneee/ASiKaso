import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { db } from '../../lib/db';
import { Search, Plus, Edit } from 'lucide-react';

const PwdProfiles = () => {
  const [profiles, setProfiles] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    setProfiles(db.getProfiles());
  }, []);

  const filteredProfiles = profiles.filter(p => 
    p.pwdNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    `${p.firstName} ${p.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.typeOfDisability.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <div className="flex justify-between items-center mb-lg">
        <h2 className="m-0">PWD Profiles</h2>
        <Link to="/admin/profiles/add" className="btn btn-primary">
          <Plus size={18} /> Add New Profile
        </Link>
      </div>

      <div className="card mb-lg">
        <div className="form-group" style={{ maxWidth: '400px' }}>
          <div className="flex items-center" style={{ position: 'relative' }}>
            <Search size={18} className="text-muted" style={{ position: 'absolute', left: '10px' }} />
            <input 
              type="text" 
              className="form-input" 
              placeholder="Search by Name, PWD Number, or Disability..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '35px' }}
            />
          </div>
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>PWD Number</th>
                <th>Name</th>
                <th>Disability</th>
                <th>Barangay</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProfiles.length > 0 ? filteredProfiles.map(p => (
                <tr key={p.id}>
                  <td className="font-medium">{p.pwdNumber}</td>
                  <td>{p.firstName} {p.lastName}</td>
                  <td>{p.typeOfDisability}</td>
                  <td>{p.barangay}</td>
                  <td>
                    <span className={`badge ${p.status === 'Active' ? 'badge-success' : 'badge-warning'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-outline" 
                      onClick={() => navigate(`/admin/profiles/edit/${p.id}`)}
                      style={{ padding: '0.25rem 0.5rem' }}
                    >
                      <Edit size={16} /> Edit
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted p-lg">No profiles found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PwdProfiles;
