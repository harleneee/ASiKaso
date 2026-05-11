import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../../lib/db';
import { Printer, Save, Send } from 'lucide-react';
import './FormStyles.css';

const PRPWDForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    applicationType: 'New', pwdNumber: '', dateApplied: '',
    lastName: '', firstName: '', middleName: '', suffix: '',
    disabilities: [], causes: [],
    address: '', contactDetails: '', dateOfBirth: '', sex: '',
    civilStatus: '', educationalAttainment: '', employmentStatus: '',
    categoryOfEmployment: '', natureOfEmployment: '', occupation: '',
    bloodType: '', organizationAffiliated: '', idReferences: '',
    familyBackground: '', accomplishedBy: '', certifyingPhysician: '',
    processingOfficer: '', approvingOfficer: '', encoder: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      const field = e.target.dataset.group; // disabilities or causes
      setFormData(prev => {
        const list = new Set(prev[field]);
        if (checked) list.add(name);
        else list.delete(name);
        return { ...prev, [field]: Array.from(list) };
      });
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSaveDraft = () => {
    db.addApplication('PRPWD_APPS', { ...formData, status: 'Draft' });
    alert('Draft Saved Successfully.');
    navigate('/track');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    db.addApplication('PRPWD_APPS', { ...formData, status: 'Submitted' });
    alert('PRPWD Application Submitted Successfully!');
    navigate('/track');
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-md no-print">
        <h2>DOH PRPWD Application Form</h2>
        <div className="flex gap-sm">
          <button className="btn btn-outline" onClick={handleSaveDraft}><Save size={18}/> Save Draft</button>
          <button className="btn btn-outline" onClick={() => window.print()}><Printer size={18}/> Print Form</button>
          <button className="btn btn-primary" onClick={handleSubmit}><Send size={18}/> Submit Application</button>
        </div>
      </div>

      <div className="printable-form card" style={{ fontSize: '12px' }}>
        <div className="text-center mb-md">
          <h3 className="m-0 font-bold">PHILIPPINE REGISTRY FOR PERSONS WITH DISABILITY (PRPWD)</h3>
          <p className="m-0 text-sm">Department of Health</p>
        </div>

        <form>
          <div className="flex justify-between mb-sm">
            <div className="flex gap-md items-center">
              <label><input type="radio" name="applicationType" value="New" checked={formData.applicationType === 'New'} onChange={handleChange} /> New Applicant</label>
              <label><input type="radio" name="applicationType" value="Renewal" checked={formData.applicationType === 'Renewal'} onChange={handleChange} /> Renewal</label>
            </div>
            <div>
              <span className="font-bold mr-sm">PWD Number:</span>
              <input type="text" name="pwdNumber" className="form-print-line w-48" value={formData.pwdNumber} onChange={handleChange} />
            </div>
            <div>
              <span className="font-bold mr-sm">Date Applied:</span>
              <input type="date" name="dateApplied" className="form-print-line w-32" value={formData.dateApplied} onChange={handleChange} />
            </div>
          </div>

          <table className="table mb-md" style={{ border: '1px solid #000' }}>
            <tbody>
              <tr>
                <td style={{ border: '1px solid #000' }}><span className="font-bold text-xs">LAST NAME</span><br/><input type="text" name="lastName" className="form-print-line w-full" value={formData.lastName} onChange={handleChange}/></td>
                <td style={{ border: '1px solid #000' }}><span className="font-bold text-xs">FIRST NAME</span><br/><input type="text" name="firstName" className="form-print-line w-full" value={formData.firstName} onChange={handleChange}/></td>
                <td style={{ border: '1px solid #000' }}><span className="font-bold text-xs">MIDDLE NAME</span><br/><input type="text" name="middleName" className="form-print-line w-full" value={formData.middleName} onChange={handleChange}/></td>
                <td style={{ border: '1px solid #000' }}><span className="font-bold text-xs">SUFFIX</span><br/><input type="text" name="suffix" className="form-print-line w-full" value={formData.suffix} onChange={handleChange}/></td>
              </tr>
            </tbody>
          </table>

          <div className="grid grid-cols-2 gap-md mb-md">
            <div style={{ border: '1px solid #000', padding: '0.5rem' }}>
              <span className="font-bold text-xs mb-sm block">TYPE OF DISABILITY</span>
              <div className="grid grid-cols-2 gap-xs">
                {['Deaf/Hard of Hearing', 'Intellectual Disability', 'Learning Disability', 'Mental Disability', 'Orthopedic Disability', 'Physical Disability', 'Psychosocial Disability', 'Speech and Language Impairment', 'Visual Disability', 'Cancer', 'Rare Disease'].map(type => (
                  <label key={type} className="flex items-center gap-sm text-xs">
                    <input type="checkbox" name={type} data-group="disabilities" checked={formData.disabilities.includes(type)} onChange={handleChange} /> {type}
                  </label>
                ))}
              </div>
            </div>
            <div style={{ border: '1px solid #000', padding: '0.5rem' }}>
              <span className="font-bold text-xs mb-sm block">CAUSE OF DISABILITY</span>
              <div className="grid grid-cols-2 gap-xs">
                {['Congenital/Inborn', 'Acquired', 'Autism', 'ADHD', 'Cerebral Palsy', 'Down Syndrome', 'Chronic Illness', 'Cerebral Injury', 'Injury'].map(cause => (
                  <label key={cause} className="flex items-center gap-sm text-xs">
                    <input type="checkbox" name={cause} data-group="causes" checked={formData.causes.includes(cause)} onChange={handleChange} /> {cause}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-md mb-md">
             <div className="form-group" style={{ gridColumn: 'span 3' }}>
              <label className="font-bold text-xs">ADDRESS</label>
              <input type="text" name="address" className="form-print-line w-full" value={formData.address} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">CONTACT DETAILS</label>
              <input type="text" name="contactDetails" className="form-print-line w-full" value={formData.contactDetails} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">DATE OF BIRTH</label>
              <input type="date" name="dateOfBirth" className="form-print-line w-full" value={formData.dateOfBirth} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">SEX</label>
              <input type="text" name="sex" className="form-print-line w-full" value={formData.sex} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">CIVIL STATUS</label>
              <input type="text" name="civilStatus" className="form-print-line w-full" value={formData.civilStatus} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">EDUCATIONAL ATTAINMENT</label>
              <input type="text" name="educationalAttainment" className="form-print-line w-full" value={formData.educationalAttainment} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label className="font-bold text-xs">EMPLOYMENT STATUS</label>
              <input type="text" name="employmentStatus" className="form-print-line w-full" value={formData.employmentStatus} onChange={handleChange} />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-md mt-xl pt-md">
            <div className="text-center">
              <input type="text" name="certifyingPhysician" className="form-print-line text-center w-full mb-xs text-xs" value={formData.certifyingPhysician} onChange={handleChange} />
              <p className="font-bold" style={{ fontSize: '10px' }}>Certifying Physician</p>
            </div>
            <div className="text-center">
              <input type="text" name="processingOfficer" className="form-print-line text-center w-full mb-xs text-xs" value={formData.processingOfficer} onChange={handleChange} />
              <p className="font-bold" style={{ fontSize: '10px' }}>Processing Officer</p>
            </div>
            <div className="text-center">
              <input type="text" name="approvingOfficer" className="form-print-line text-center w-full mb-xs text-xs" value={formData.approvingOfficer} onChange={handleChange} />
              <p className="font-bold" style={{ fontSize: '10px' }}>Approving Officer</p>
            </div>
            <div className="text-center">
              <input type="text" name="encoder" className="form-print-line text-center w-full mb-xs text-xs" value={formData.encoder} onChange={handleChange} />
              <p className="font-bold" style={{ fontSize: '10px' }}>Encoder</p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PRPWDForm;
