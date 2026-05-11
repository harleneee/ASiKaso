import React, { useState, useEffect } from 'react';
import { db } from '../../lib/db';
import { useAuth } from '../../context/AuthContext';
import { Megaphone, Plus, Send } from 'lucide-react';

const Announcements = () => {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', content: '' });

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = () => {
    setAnnouncements(db.getAnnouncements().reverse()); // newest first
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    db.addAnnouncement({ ...formData, author: user.name });
    setFormData({ title: '', content: '' });
    setShowAddForm(false);
    loadAnnouncements();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-lg">
        <h2 className="m-0 flex items-center gap-sm"><Megaphone className="text-primary"/> Announcements & Updates</h2>
        {(user.role === 'admin' || user.role === 'staff') && (
          <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
            {showAddForm ? 'Cancel' : <><Plus size={18}/> Post Update</>}
          </button>
        )}
      </div>

      {showAddForm && (
        <div className="card mb-lg" style={{ borderLeft: '4px solid var(--primary)' }}>
          <h3 className="mb-md">New Announcement</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Title</label>
              <input type="text" className="form-input" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} required />
            </div>
            <div className="form-group">
              <label className="form-label">Content</label>
              <textarea className="form-textarea" rows="4" value={formData.content} onChange={e => setFormData({ ...formData, content: e.target.value })} required></textarea>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="btn btn-primary"><Send size={18}/> Post Announcement</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex-col gap-md">
        {announcements.length > 0 ? announcements.map(ann => (
          <div key={ann.id} className="card">
            <div className="flex justify-between items-start mb-sm">
              <h3 className="m-0 text-primary">{ann.title}</h3>
              <span className="text-xs text-muted font-medium">{new Date(ann.date).toLocaleDateString()}</span>
            </div>
            <p className="mb-sm" style={{ whiteSpace: 'pre-wrap' }}>{ann.content}</p>
            <p className="text-xs text-muted m-0">Posted by: {ann.author}</p>
          </div>
        )) : (
          <div className="text-center p-xl text-muted">No announcements posted yet.</div>
        )}
      </div>
    </div>
  );
};

export default Announcements;
