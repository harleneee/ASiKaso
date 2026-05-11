import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { db } from '../../lib/db';
import { ArrowLeft, Save } from 'lucide-react';

const PwdProfileForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    pwdNumber: '', lastName: '', firstName: '', middleName: '', suffix: '',
    typeOfDisability: '', causeOfDisability: '',
    address: '', barangay: '', city: 'Pasig', province: 'Metro Manila',
    contactNumber: '', emailAddress: '', dateOfBirth: '', sex: 'Male', civilStatus: 'Single',
    educationalAttainment: '', employmentStatus: '', occupation: '', bloodType: '',
    organizationAffiliated: '', idReferences: { sss: '', gsis: '', psn: '', philhealth: '' },
    familyBackground: '', status: 'Active'
  });

  useEffect(() => {
    if (isEdit) {
      const profile = db.getProfile(id);
      if (profile) setFormData(profile);
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('id_')) {
      const ref = name.split('_')[1];
      setFormData(prev => ({ ...prev, idReferences: { ...prev.idReferences, [ref]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEdit) {
      db.updateProfile(id, formData);
    } else {
      db.addProfile(formData);
    }
    navigate('/admin/profiles');
  };

  return (
    <div>
      <div className="flex items-center gap-md mb-lg">
        <Link to="/admin/profiles" className="btn btn-outline" style={{ padding: '0.5rem' }}><ArrowLeft size={20} /></Link>
        <h2 className="m-0">{isEdit ? 'Edit PWD Profile' : 'Add New PWD Profile'}</h2>
      </div>

      <form onSubmit={handleSubmit} className="card">
        <h3 className="mb-md text-primary">Personal Information</h3>
        <div className="grid grid-cols-3 gap-md mb-lg">
          <div className="form-group"><label className="form-label">PWD Number</label><input type="text" name="pwdNumber" className="form-input" value={formData.pwdNumber} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">First Name</label><input type="text" name="firstName" className="form-input" value={formData.firstName} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Last Name</label><input type="text" name="lastName" className="form-input" value={formData.lastName} onChange={handleChange} required /></div>
          <div className="form-group"><label className="form-label">Middle Name</label><input type="text" name="middleName" className="form-input" value={formData.middleName} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Suffix</label><input type="text" name="suffix" className="form-input" value={formData.suffix} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Date of Birth</label><input type="date" name="dateOfBirth" className="form-input" value={formData.dateOfBirth} onChange={handleChange} required /></div>
          <div className="form-group">
            <label className="form-label">Sex</label>
            <select name="sex" className="form-select" value={formData.sex} onChange={handleChange}>
              <option value="Male">Male</option><option value="Female">Female</option>
            </select>
          </div>
          <div className="form-group"><label className="form-label">Civil Status</label><input type="text" name="civilStatus" className="form-input" value={formData.civilStatus} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Blood Type</label><input type="text" name="bloodType" className="form-input" value={formData.bloodType} onChange={handleChange} /></div>
        </div>

        <h3 className="mb-md text-primary">Disability Information</h3>
        <div className="grid grid-cols-2 gap-md mb-lg">
          <div className="form-group">
            <label className="form-label">Type of Disability</label>
            <select name="typeOfDisability" className="form-select" value={formData.typeOfDisability} onChange={handleChange} required>
              <option value="">Select...</option>
              <option value="Deaf/Hard of Hearing">Deaf/Hard of Hearing</option>
              <option value="Intellectual Disability">Intellectual Disability</option>
              <option value="Learning Disability">Learning Disability</option>
              <option value="Mental Disability">Mental Disability</option>
              <option value="Orthopedic Disability">Orthopedic Disability</option>
              <option value="Physical Disability">Physical Disability</option>
              <option value="Psychosocial Disability">Psychosocial Disability</option>
              <option value="Speech and Language Impairment">Speech and Language Impairment</option>
              <option value="Visual Disability">Visual Disability</option>
              <option value="Cancer">Cancer</option>
              <option value="Rare Disease">Rare Disease</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label">Cause of Disability</label>
            <select name="causeOfDisability" className="form-select" value={formData.causeOfDisability} onChange={handleChange}>
              <option value="">Select...</option>
              <option value="Congenital/Inborn">Congenital/Inborn</option>
              <option value="Acquired">Acquired</option>
              <option value="Autism">Autism</option>
              <option value="ADHD">ADHD</option>
              <option value="Cerebral Palsy">Cerebral Palsy</option>
              <option value="Down Syndrome">Down Syndrome</option>
            </select>
          </div>
        </div>

        <h3 className="mb-md text-primary">Contact & Address</h3>
        <div className="grid grid-cols-2 gap-md mb-lg">
          <div className="form-group"><label className="form-label">Contact Number</label><input type="text" name="contactNumber" className="form-input" value={formData.contactNumber} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Email Address</label><input type="email" name="emailAddress" className="form-input" value={formData.emailAddress} onChange={handleChange} /></div>
          <div className="form-group" style={{ gridColumn: 'span 2' }}><label className="form-label">Address</label><input type="text" name="address" className="form-input" value={formData.address} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Barangay</label><input type="text" name="barangay" className="form-input" value={formData.barangay} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">City</label><input type="text" name="city" className="form-input" value={formData.city} onChange={handleChange} /></div>
        </div>

        <h3 className="mb-md text-primary">Other Details</h3>
        <div className="grid grid-cols-2 gap-md mb-lg">
          <div className="form-group"><label className="form-label">Educational Attainment</label><input type="text" name="educationalAttainment" className="form-input" value={formData.educationalAttainment} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Employment Status</label><input type="text" name="employmentStatus" className="form-input" value={formData.employmentStatus} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Occupation</label><input type="text" name="occupation" className="form-input" value={formData.occupation} onChange={handleChange} /></div>
          <div className="form-group"><label className="form-label">Organization Affiliated</label><input type="text" name="organizationAffiliated" className="form-input" value={formData.organizationAffiliated} onChange={handleChange} /></div>
        </div>

        <div className="flex justify-end gap-md">
          <Link to="/admin/profiles" className="btn btn-outline">Cancel</Link>
          <button type="submit" className="btn btn-primary"><Save size={18} /> Save Profile</button>
        </div>
      </form>
    </div>
  );
};

export default PwdProfileForm;
