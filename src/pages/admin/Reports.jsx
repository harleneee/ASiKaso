import React, { useState } from 'react';
import { db } from '../../lib/db';
import { Printer, Download } from 'lucide-react';

const Reports = () => {
  const [reportType, setReportType] = useState('pwdList');
  const [reportData, setReportData] = useState([]);

  const generateReport = () => {
    switch(reportType) {
      case 'pwdList':
        setReportData(db.getProfiles());
        break;
      case 'burialApps':
        setReportData(db.getApplications('BURIAL_APPS'));
        break;
      case 'prpwdApps':
        setReportData(db.getApplications('PRPWD_APPS'));
        break;
      case 'certifications':
        setReportData(db.getApplications('CERTIFICATIONS'));
        break;
      case 'approvedApps':
        const approved = [...db.getApplications('BURIAL_APPS'), ...db.getApplications('PRPWD_APPS')]
          .filter(a => a.status === 'Approved');
        setReportData(approved);
        break;
      default:
        setReportData([]);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-md no-print">
        <h2 className="m-0">System Reports</h2>
        <button className="btn btn-primary" onClick={() => window.print()}><Printer size={18}/> Print Report</button>
      </div>

      <div className="card mb-lg no-print">
        <div className="flex gap-md items-end">
          <div className="form-group flex-1 m-0">
            <label className="form-label">Select Report Type</label>
            <select className="form-select" value={reportType} onChange={(e) => setReportType(e.target.value)}>
              <option value="pwdList">List of Registered PWD Members</option>
              <option value="burialApps">Burial Assistance Applications</option>
              <option value="prpwdApps">PRPWD Applications</option>
              <option value="certifications">Barangay Certifications</option>
              <option value="approvedApps">All Approved Applications</option>
            </select>
          </div>
          <button className="btn btn-secondary" onClick={generateReport}>Generate</button>
        </div>
      </div>

      {reportData.length > 0 && (
        <div className="card print-only-card" style={{ backgroundColor: '#fff' }}>
          <div className="text-center mb-lg">
            <h3 className="m-0 uppercase font-bold">Abot-Kamay Barangay PWD System</h3>
            <p className="m-0 text-muted">Generated Report: {reportType.replace(/([A-Z])/g, ' $1').toUpperCase()}</p>
            <p className="m-0 text-sm">{new Date().toLocaleDateString()}</p>
          </div>

          <div className="table-container">
            <table className="table" style={{ fontSize: '0.875rem' }}>
              <thead>
                <tr>
                  {reportType === 'pwdList' ? (
                    <><th>PWD No.</th><th>Name</th><th>Disability</th><th>Contact</th><th>Status</th></>
                  ) : reportType === 'certifications' ? (
                    <><th>Date</th><th>Claimant</th><th>Deceased</th><th>Purpose</th></>
                  ) : (
                    <><th>Ref No.</th><th>Applicant/Claimant</th><th>Date Submitted</th><th>Status</th></>
                  )}
                </tr>
              </thead>
              <tbody>
                {reportData.map((item, index) => (
                  <tr key={index}>
                    {reportType === 'pwdList' ? (
                      <>
                        <td>{item.pwdNumber}</td>
                        <td>{item.lastName}, {item.firstName}</td>
                        <td>{item.typeOfDisability}</td>
                        <td>{item.contactNumber}</td>
                        <td>{item.status}</td>
                      </>
                    ) : reportType === 'certifications' ? (
                      <>
                        <td>{item.date}</td>
                        <td>{item.nameOfClaimant}</td>
                        <td>{item.nameOfDeceased}</td>
                        <td>{item.purpose}</td>
                      </>
                    ) : (
                      <>
                        <td>{item.referenceNumber}</td>
                        <td>{item.nameOfClaimant || `${item.firstName} ${item.lastName}`}</td>
                        <td>{new Date(item.dateSubmitted).toLocaleDateString()}</td>
                        <td>{item.status}</td>
                      </>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
