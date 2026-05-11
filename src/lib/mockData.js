// Mock initial data
export const initialUsers = [
  { id: 'u1', name: 'Admin User', role: 'admin', username: 'admin', password: 'password' },
  { id: 'u2', name: 'Staff User', role: 'staff', username: 'staff', password: 'password' },
  { id: 'u3', name: 'Juan Dela Cruz', role: 'pwd', username: 'juan', password: 'password', pwdNumber: 'PWD-001' }
];

export const initialProfiles = [
  {
    id: 'p1',
    pwdNumber: 'PWD-001',
    lastName: 'Dela Cruz',
    firstName: 'Juan',
    middleName: 'M',
    suffix: '',
    typeOfDisability: 'Orthopedic Disability',
    causeOfDisability: 'Acquired',
    address: '123 Rizal St.',
    barangay: 'San Jose',
    city: 'Pasig',
    province: 'Metro Manila',
    contactNumber: '09123456789',
    emailAddress: 'juan@example.com',
    dateOfBirth: '1985-05-15',
    sex: 'Male',
    civilStatus: 'Married',
    educationalAttainment: 'College Graduate',
    employmentStatus: 'Employed',
    occupation: 'Freelancer',
    bloodType: 'O+',
    organizationAffiliated: 'None',
    idReferences: { sss: '123', gsis: '', psn: '', philhealth: '456' },
    familyBackground: 'Wife: Maria Dela Cruz',
    dateRegistered: '2023-01-10',
    status: 'Active'
  }
];

export const initialAnnouncements = [
  { id: 'a1', title: 'PWD ID Renewal 2026', content: 'Please renew your IDs by June 2026.', date: '2026-05-01', author: 'Admin' },
  { id: 'a2', title: 'Medical Mission', content: 'Free checkups this weekend at the Barangay Hall.', date: '2026-05-05', author: 'Staff' }
];
