import { initialUsers, initialProfiles, initialAnnouncements } from './mockData';

const DB_KEYS = {
  USERS: 'abot_kamay_users',
  PROFILES: 'abot_kamay_profiles',
  BURIAL_APPS: 'abot_kamay_burial',
  PRPWD_APPS: 'abot_kamay_prpwd',
  CERTIFICATIONS: 'abot_kamay_certs',
  ANNOUNCEMENTS: 'abot_kamay_announcements',
  LOGS: 'abot_kamay_logs'
};

export const initializeDB = () => {
  if (!localStorage.getItem(DB_KEYS.USERS)) {
    localStorage.setItem(DB_KEYS.USERS, JSON.stringify(initialUsers));
  }
  if (!localStorage.getItem(DB_KEYS.PROFILES)) {
    localStorage.setItem(DB_KEYS.PROFILES, JSON.stringify(initialProfiles));
  }
  if (!localStorage.getItem(DB_KEYS.ANNOUNCEMENTS)) {
    localStorage.setItem(DB_KEYS.ANNOUNCEMENTS, JSON.stringify(initialAnnouncements));
  }
  if (!localStorage.getItem(DB_KEYS.BURIAL_APPS)) {
    localStorage.setItem(DB_KEYS.BURIAL_APPS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.PRPWD_APPS)) {
    localStorage.setItem(DB_KEYS.PRPWD_APPS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.CERTIFICATIONS)) {
    localStorage.setItem(DB_KEYS.CERTIFICATIONS, JSON.stringify([]));
  }
  if (!localStorage.getItem(DB_KEYS.LOGS)) {
    localStorage.setItem(DB_KEYS.LOGS, JSON.stringify([]));
  }
};

const getCollection = (key) => JSON.parse(localStorage.getItem(key) || '[]');
const setCollection = (key, data) => localStorage.setItem(key, JSON.stringify(data));

export const db = {
  // Users
  getUsers: () => getCollection(DB_KEYS.USERS),
  getUser: (username, password) => {
    const users = getCollection(DB_KEYS.USERS);
    return users.find(u => u.username === username && u.password === password) || null;
  },
  addUser: (user) => {
    const users = getCollection(DB_KEYS.USERS);
    const newUser = { ...user, id: `u${Date.now()}` };
    setCollection(DB_KEYS.USERS, [...users, newUser]);
    return newUser;
  },

  // Profiles
  getProfiles: () => getCollection(DB_KEYS.PROFILES),
  getProfile: (id) => getCollection(DB_KEYS.PROFILES).find(p => p.id === id),
  addProfile: (profile) => {
    const profiles = getCollection(DB_KEYS.PROFILES);
    const newProfile = { ...profile, id: `p${Date.now()}`, dateRegistered: new Date().toISOString().split('T')[0] };
    setCollection(DB_KEYS.PROFILES, [...profiles, newProfile]);
    return newProfile;
  },
  updateProfile: (id, updates) => {
    const profiles = getCollection(DB_KEYS.PROFILES);
    const index = profiles.findIndex(p => p.id === id);
    if (index > -1) {
      profiles[index] = { ...profiles[index], ...updates };
      setCollection(DB_KEYS.PROFILES, profiles);
    }
  },

  // Apps Generic
  getApplications: (type) => getCollection(DB_KEYS[type]),
  addApplication: (type, app) => {
    const apps = getCollection(DB_KEYS[type]);
    const newApp = { 
      ...app, 
      id: `app${Date.now()}`, 
      referenceNumber: `REF-${Date.now().toString().slice(-6)}`,
      status: app.status || 'Submitted',
      dateSubmitted: new Date().toISOString()
    };
    setCollection(DB_KEYS[type], [...apps, newApp]);
    
    // Log status
    db.addLog({
      applicationId: newApp.id,
      referenceNumber: newApp.referenceNumber,
      status: newApp.status,
      date: new Date().toISOString(),
      remarks: 'Application submitted.'
    });

    return newApp;
  },
  updateApplicationStatus: (type, id, status, remarks = '') => {
    const apps = getCollection(DB_KEYS[type]);
    const index = apps.findIndex(a => a.id === id);
    if (index > -1) {
      apps[index].status = status;
      setCollection(DB_KEYS[type], apps);
      
      db.addLog({
        applicationId: id,
        referenceNumber: apps[index].referenceNumber,
        status: status,
        date: new Date().toISOString(),
        remarks
      });
    }
  },

  // Logs
  getLogs: (referenceNumber) => {
    return getCollection(DB_KEYS.LOGS).filter(l => l.referenceNumber === referenceNumber);
  },
  addLog: (log) => {
    const logs = getCollection(DB_KEYS.LOGS);
    setCollection(DB_KEYS.LOGS, [...logs, { ...log, id: `log${Date.now()}` }]);
  },

  // Announcements
  getAnnouncements: () => getCollection(DB_KEYS.ANNOUNCEMENTS),
  addAnnouncement: (announcement) => {
    const anns = getCollection(DB_KEYS.ANNOUNCEMENTS);
    const newAnn = { ...announcement, id: `a${Date.now()}`, date: new Date().toISOString().split('T')[0] };
    setCollection(DB_KEYS.ANNOUNCEMENTS, [...anns, newAnn]);
  }
};
