import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../lib/db';
import { Printer, Save, Send } from 'lucide-react';
import './FormStyles.css';

const BurialForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nameOfDeceased: '', pwdIdNumber: '', nameOfClaimant: '', contactNumber: '',
    relationship: '', address: '', funeralService: '',
    checklist: { deathCert: false, pwdId: false, votersId: false, brgyCert: false, cswdoCert: false },
    accomplishedBy: '', dateReceived: '', receivedBy: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, checklist: { ...prev.checklist, [name]: checked } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSaveDraft = () => {
    db.addApplication('BURIAL_APPS', { ...formData, status: 'Draft' });
    alert('Draft Saved Successfully. Reference Number generated.');
    navigate('/track');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    db.addApplication('BURIAL_APPS', { ...formData, status: 'Submitted' });
    alert('Application Submitted Successfully!');
    navigate('/track');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-md no-print">
        <h2>Burial Assistance Application Form</h2>
        <div className="flex gap-sm">
          <button className="btn btn-outline" onClick={handleSaveDraft}><Save size={18}/> Save Draft</button>
          <button className="btn btn-outline" onClick={() => window.print()}><Printer size={18}/> Print Form</button>
          <button className="btn btn-primary" onClick={handleSubmit}><Send size={18}/> Submit Application</button>
        </div>
      </div>

      <div className="printable-form card">
        <div className="text-center mb-xl">
          <h3 className="m-0 font-bold">REPUBLIC OF THE PHILIPPINES</h3>
          <p className="m-0 text-sm">City of Pasig</p>
          <p className="m-0 text-sm">Barangay San Jose</p>
          <h2 className="mt-md font-bold underline">PWD BURIAL ASSISTANCE FORM</h2>
        </div>

        <form>
          <div className="grid grid-cols-2 gap-md mb-lg">
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label font-bold">Name of Deceased PWD Member</label>
              <input type="text" name="nameOfDeceased" className="form-input form-print-line" value={formData.nameOfDeceased} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label font-bold">PWD ID Number</label>
              <input type="text" name="pwdIdNumber" className="form-input form-print-line" value={formData.pwdIdNumber} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label font-bold">Name of Claimant</label>
              <input type="text" name="nameOfClaimant" className="form-input form-print-line" value={formData.nameOfClaimant} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label font-bold">Relationship to Deceased</label>
              <input type="text" name="relationship" className="form-input form-print-line" value={formData.relationship} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="form-label font-bold">Contact Number</label>
              <input type="text" name="contactNumber" className="form-input form-print-line" value={formData.contactNumber} onChange={handleChange} />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label font-bold">Address</label>
              <input type="text" name="address" className="form-input form-print-line" value={formData.address} onChange={handleChange} />
            </div>
            <div className="form-group" style={{ gridColumn: 'span 2' }}>
              <label className="form-label font-bold">Funeral Service</label>
              <input type="text" name="funeralService" className="form-input form-print-line" value={formData.funeralService} onChange={handleChange} />
            </div>
          </div>

          <h4 className="mb-sm font-bold">REQUIREMENTS CHECKLIST</h4>
          <div className="mb-lg" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="flex items-center gap-sm"><input type="checkbox" name="deathCert" checked={formData.checklist.deathCert} onChange={handleChange} /> Xerox Copy of Registered Death Certificate with Original CTC</label>
            <label className="flex items-center gap-sm"><input type="checkbox" name="pwdId" checked={formData.checklist.pwdId} onChange={handleChange} /> Original PWD ID</label>
            <label className="flex items-center gap-sm"><input type="checkbox" name="votersId" checked={formData.checklist.votersId} onChange={handleChange} /> Xerox Copy of Latest Voter's ID/Cert of Claimant</label>
            <label className="flex items-center gap-sm"><input type="checkbox" name="brgyCert" checked={formData.checklist.brgyCert} onChange={handleChange} /> Pagpapatunay from Barangay</label>
            <label className="flex items-center gap-sm"><input type="checkbox" name="cswdoCert" checked={formData.checklist.cswdoCert} onChange={handleChange} /> Pagpapatunay from CSWDO</label>
          </div>

          <div className="grid grid-cols-2 gap-xl mt-xl pt-lg">
            <div className="text-center">
              <input type="text" name="accomplishedBy" className="form-input form-print-line text-center mb-xs" value={formData.accomplishedBy} onChange={handleChange} />
              <p className="text-sm font-bold">Accomplished By (Signature over Printed Name)</p>
            </div>
            <div className="text-center">
              <input type="date" name="dateReceived" className="form-input form-print-line text-center mb-xs" value={formData.dateReceived} onChange={handleChange} />
              <p className="text-sm font-bold">Date Received</p>
            </div>
            <div className="text-center" style={{ gridColumn: 'span 2', width: '50%', margin: '0 auto' }}>
              <input type="text" name="receivedBy" className="form-input form-print-line text-center mb-xs" value={formData.receivedBy} onChange={handleChange} />
              <p className="text-sm font-bold">Received By (Staff)</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BurialForm;
