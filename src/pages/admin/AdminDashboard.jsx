import React, { useEffect, useState } from 'react';
import { db } from '../../lib/db';
import { Users, FileText, CheckCircle, AlertTriangle, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const COLORS = ['#1E3A8A', '#16A34A', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProfiles: 0,
    pendingApps: 0,
    approvedApps: 0,
    missingReqs: 0,
    burialApps: 0
  });

  const [disabilityData, setDisabilityData] = useState([]);
  const [statusData, setStatusData] = useState([]);

  useEffect(() => {
    const profiles = db.getProfiles();
    const burialApps = db.getApplications('BURIAL_APPS');
    const prpwdApps = db.getApplications('PRPWD_APPS');
    
    const allApps = [...burialApps, ...prpwdApps];

    // Summary Cards
    setStats({
      totalProfiles: profiles.length,
      pendingApps: allApps.filter(a => a.status === 'Submitted' || a.status === 'For Review').length,
      approvedApps: allApps.filter(a => a.status === 'Approved').length,
      missingReqs: allApps.filter(a => a.status === 'Missing Requirements').length,
      burialApps: burialApps.length
    });

    // Disability Distribution Chart
    const disabilityCounts = {};
    profiles.forEach(p => {
      disabilityCounts[p.typeOfDisability] = (disabilityCounts[p.typeOfDisability] || 0) + 1;
    });
    setDisabilityData(Object.keys(disabilityCounts).map(key => ({ name: key, value: disabilityCounts[key] })));

    // Status Summary Chart
    const statusCounts = {};
    allApps.forEach(a => {
      statusCounts[a.status] = (statusCounts[a.status] || 0) + 1;
    });
    setStatusData(Object.keys(statusCounts).map(key => ({ name: key, count: statusCounts[key] })));

  }, []);

  return (
    <div>
      <h2 className="mb-lg">Admin Dashboard</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-md mb-lg">
        <div className="card flex items-center gap-md">
          <div className="p-sm bg-main rounded" style={{ backgroundColor: 'var(--bg-main)' }}>
            <Users size={24} className="text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted">Total PWD Members</p>
            <h3 className="m-0" style={{ margin: 0 }}>{stats.totalProfiles}</h3>
          </div>
        </div>
        <div className="card flex items-center gap-md">
          <div className="p-sm bg-main rounded" style={{ backgroundColor: 'var(--bg-main)' }}>
            <FileText size={24} className="text-secondary" />
          </div>
          <div>
            <p className="text-sm text-muted">Pending Applications</p>
            <h3 className="m-0" style={{ margin: 0 }}>{stats.pendingApps}</h3>
          </div>
        </div>
        <div className="card flex items-center gap-md">
          <div className="p-sm bg-main rounded" style={{ backgroundColor: 'var(--bg-main)' }}>
            <CheckCircle size={24} style={{ color: 'var(--success)' }} />
          </div>
          <div>
            <p className="text-sm text-muted">Approved</p>
            <h3 className="m-0" style={{ margin: 0 }}>{stats.approvedApps}</h3>
          </div>
        </div>
        <div className="card flex items-center gap-md">
          <div className="p-sm bg-main rounded" style={{ backgroundColor: 'var(--bg-main)' }}>
            <AlertTriangle size={24} style={{ color: 'var(--warning)' }} />
          </div>
          <div>
            <p className="text-sm text-muted">Missing Requirements</p>
            <h3 className="m-0" style={{ margin: 0 }}>{stats.missingReqs}</h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-lg mb-lg">
        <div className="card">
          <h4 className="mb-md">Disability Type Distribution</h4>
          <div style={{ width: '100%', height: 300 }}>
            {disabilityData.length > 0 ? (
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={disabilityData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {disabilityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted text-center mt-xl">No data available</p>
            )}
          </div>
        </div>

        <div className="card">
          <h4 className="mb-md">Application Status Summary</h4>
          <div style={{ width: '100%', height: 300 }}>
            {statusData.length > 0 ? (
              <ResponsiveContainer>
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="var(--primary)" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-muted text-center mt-xl">No data available</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
