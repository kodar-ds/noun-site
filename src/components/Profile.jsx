import React, { useState } from 'react';
import {
  User,
  BookOpen,
  Award,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Save,
  Flame,
  CheckCircle,
  Clock,
  Edit3
} from 'lucide-react';

export default function Profile({ profile, onUpdateProfile, courses }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ ...profile });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateProfile(formData);
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>

      {/* Header Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #006633 0%, #004d26 100%)',
        color: '#ffffff',
        padding: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <img
            src={formData.avatar}
            alt={formData.name}
            style={{
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              border: '4px solid #ffffff',
              objectFit: 'cover'
            }}
          />
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>{formData.name}</h1>
              <span className="badge badge-gold">{formData.level}</span>
            </div>
            <p style={{ opacity: 0.9, marginTop: '0.2rem', fontSize: '0.95rem' }}>
              Matriculation No: <strong>{formData.matricNo}</strong>
            </p>
            <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.75rem', fontSize: '0.85rem', opacity: 0.95, flexWrap: 'wrap' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <BookOpen size={16} /> Faculty of {formData.faculty}
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <MapPin size={16} /> {formData.studyCentre}
              </span>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            style={{
              backgroundColor: isEditing ? '#ffffff' : 'rgba(255,255,255,0.2)',
              color: isEditing ? 'var(--noun-green-primary)' : '#ffffff',
              padding: '0.65rem 1.25rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 700,
              fontSize: '0.88rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              transition: 'all 0.2s ease'
            }}
          >
            <Edit3 size={16} />
            {isEditing ? 'Cancel Edit' : 'Edit Profile'}
          </button>
        </div>
      </div>

      {saveSuccess && (
        <div style={{
          backgroundColor: '#dcfce7',
          color: '#15803d',
          padding: '1rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid #bbf7d0',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <CheckCircle size={20} /> Profile details updated successfully!
        </div>
      )}

      {/* Main Grid Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>

        {/* Academic Overview & Stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          <div className="card">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={20} color="var(--noun-green-primary)" />
              Academic Performance & Progress
            </h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Cumulative GPA</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--noun-green-primary)', marginTop: '0.2rem' }}>
                  {formData.cgpa}
                </div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Credits Completed</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, marginTop: '0.2rem' }}>
                  {formData.totalCredits} Units
                </div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Study Streak</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#b45309', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
                  <Flame size={20} fill="#f59e0b" color="#f59e0b" /> {formData.studyStreak} Days
                </div>
              </div>

              <div style={{ backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #e2e8f0' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>TMAs Submitted</div>
                <div style={{ fontSize: '1.4rem', fontWeight: 800, marginTop: '0.2rem' }}>
                  {formData.tmasSubmitted} / {formData.tmasTotal}
                </div>
              </div>
            </div>
          </div>

          {/* Enrolled Courses Summary */}
          <div className="card">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={20} color="var(--noun-green-primary)" />
              Registered Courses ({courses.length})
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {courses.map((course) => (
                <div key={course.code} style={{
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  padding: '0.75rem 1rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid #f1f5f9'
                }}>
                  <div>
                    <span className="badge badge-green" style={{ fontSize: '0.7rem' }}>{course.code}</span>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.25rem' }}>{course.title}</div>
                  </div>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                    {course.units} Units
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Profile Details or Edit Form */}
        <div className="card">
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={20} color="var(--noun-green-primary)" />
            Personal Bio & Settings
          </h2>

          {isEditing ? (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Matriculation Number</label>
                <input
                  type="text"
                  name="matricNo"
                  value={formData.matricNo}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  required
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Phone Number</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Study Centre</label>
                <input
                  type="text"
                  name="studyCentre"
                  value={formData.studyCentre}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.25rem' }}>Level</label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  style={{ width: '100%', padding: '0.6rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="100 Level">100 Level</option>
                  <option value="200 Level">200 Level</option>
                  <option value="300 Level">300 Level</option>
                  <option value="400 Level">400 Level</option>
                  <option value="Postgraduate">Postgraduate</option>
                </select>
              </div>

              <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.75rem' }}>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  <Save size={16} /> Save Profile Changes
                </button>
              </div>
            </form>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <Mail size={18} color="var(--noun-green-primary)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Email Address</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{formData.email}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <Phone size={18} color="var(--noun-green-primary)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Phone Contact</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{formData.phone}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <MapPin size={18} color="var(--noun-green-primary)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Study Centre</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{formData.studyCentre}</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingBottom: '0.75rem', borderBottom: '1px solid #f1f5f9' }}>
                <BookOpen size={18} color="var(--noun-green-primary)" />
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Department & Level</div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 600 }}>{formData.department} ({formData.level})</div>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
