import React, { useState, useEffect } from 'react';
import { db } from '../../lib/db';
import { CheckCircle, AlertCircle, XCircle } from 'lucide-react';

const RequirementsVerification = () => {
  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [appType, setAppType] = useState(''); // BURIAL_APPS or PRPWD_APPS
  
  // Requirement states
  const [reqStatus, setReqStatus] = useState({});
  const [remarks, setRemarks] = useState('');
  const [overallStatus, setOverallStatus] = useState('For Review');

  useEffect(() => {
    loadApplications();
  }, []);

  const loadApplications = () => {
    const burial = db.getApplications('BURIAL_APPS').map(a => ({ ...a, type: 'BURIAL_APPS', typeName: 'Burial Assistance' }));
    const prpwd = db.getApplications('PRPWD_APPS').map(a => ({ ...a, type: 'PRPWD_APPS', typeName: 'PRPWD Registration' }));
    const all = [...burial, ...prpwd].filter(a => a.status !== 'Draft' && a.status !== 'Approved');
    setApplications(all);
  };

  const handleSelectApp = (app) => {
    setSelectedApp(app);
    setAppType(app.type);
    setOverallStatus(app.status === 'Submitted' ? 'For Review' : app.status);
    setRemarks('');
    
    // Initialize mock requirement fields based on type
    let initialReqs = {};
    if (app.type === 'BURIAL_APPS') {
      initialReqs = {
        deathCert: 'Pending',
        pwdId: 'Pending',
        votersId: 'Pending',
        brgyCert: 'Pending',
        cswdoCert: 'Pending'
      };
    } else {
      initialReqs = {
        medicalCert: 'Pending',
        idPicture: 'Pending',
        proofOfAddress: 'Pending'
      };
    }
    setReqStatus(initialReqs);
  };

  const handleReqChange = (key, status) => {
    setReqStatus(prev => ({ ...prev, [key]: status }));
  };

  const handleUpdateStatus = () => {
    if (!selectedApp) return;
    db.updateApplicationStatus(appType, selectedApp.id, overallStatus, remarks);
    alert('Application status updated successfully.');
    setSelectedApp(null);
    loadApplications();
  };

  return (
    <div>
      <h2 className="mb-lg">Requirements Verification</h2>
      
      <div className="grid grid-cols-3 gap-lg">
        {/* Applications List */}
        <div className="card" style={{ gridColumn: 'span 1', maxHeight: '70vh', overflowY: 'auto' }}>
          <h3 className="mb-md">Pending Verification</h3>
          {applications.length > 0 ? (
            <div className="flex-col gap-sm">
              {applications.map(app => (
                <div 
                  key={app.id} 
                  className={`p-sm border rounded cursor-pointer ${selectedApp?.id === app.id ? 'bg-main border-primary' : ''}`}
                  onClick={() => handleSelectApp(app)}
                  style={{ borderColor: selectedApp?.id === app.id ? 'var(--primary)' : 'var(--border)' }}
                >
                  <p className="font-bold text-sm m-0">{app.referenceNumber}</p>
                  <p className="text-xs text-muted m-0">{app.typeName}</p>
                  <span className={`badge mt-xs ${app.status === 'Missing Requirements' ? 'badge-error' : 'badge-warning'}`}>
                    {app.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-muted text-sm">No pending applications found.</p>
          )}
        </div>

        {/* Verification Panel */}
        <div className="card" style={{ gridColumn: 'span 2' }}>
          {selectedApp ? (
            <div>
              <h3 className="mb-md">Review Requirements: {selectedApp.referenceNumber}</h3>
              <div className="mb-md p-md bg-main rounded" style={{ backgroundColor: 'var(--bg-main)' }}>
                <p><strong>Applicant:</strong> {selectedApp.nameOfClaimant || selectedApp.firstName + ' ' + selectedApp.lastName}</p>
                <p><strong>Type:</strong> {selectedApp.typeName}</p>
                <p><strong>Date Submitted:</strong> {new Date(selectedApp.dateSubmitted).toLocaleDateString()}</p>
              </div>

              <h4 className="mb-sm">Document Checklist</h4>
              <div className="flex-col gap-sm mb-lg">
                {Object.keys(reqStatus).map(key => (
                  <div key={key} className="flex items-center justify-between p-sm border rounded">
                    <span className="text-sm font-medium">{key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}</span>
                    <div className="flex gap-sm">
                      <button 
                        className={`btn ${reqStatus[key] === 'Submitted' ? 'btn-primary' : 'btn-outline'}`}
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => handleReqChange(key, 'Submitted')}
                      >
                        <CheckCircle size={14} /> Submitted
                      </button>
                      <button 
                        className={`btn ${reqStatus[key] === 'Missing' ? 'btn-danger' : 'btn-outline'}`}
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => handleReqChange(key, 'Missing')}
                      >
                        <XCircle size={14} /> Missing
                      </button>
                      <button 
                        className={`btn ${reqStatus[key] === 'Needs Correction' ? 'btn-secondary' : 'btn-outline'}`}
                        style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                        onClick={() => handleReqChange(key, 'Needs Correction')}
                      >
                        <AlertCircle size={14} /> Needs Correction
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-md mb-lg">
                <div className="form-group">
                  <label className="form-label">Overall Application Status</label>
                  <select className="form-select" value={overallStatus} onChange={e => setOverallStatus(e.target.value)}>
                    <option value="For Review">For Review</option>
                    <option value="Missing Requirements">Missing Requirements</option>
                    <option value="Approved">Approved</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Remarks (Optional)</label>
                  <input type="text" className="form-input" value={remarks} onChange={e => setRemarks(e.target.value)} placeholder="E.g., Please resubmit clearer ID picture" />
                </div>
              </div>

              <div className="flex justify-end gap-md">
                <button className="btn btn-outline" onClick={() => setSelectedApp(null)}>Cancel</button>
                <button className="btn btn-primary" onClick={handleUpdateStatus}>Update Status</button>
              </div>
            </div>
          ) : (
            <div className="flex justify-center items-center h-full text-muted">
              <p>Select an application from the list to begin verification.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RequirementsVerification;
