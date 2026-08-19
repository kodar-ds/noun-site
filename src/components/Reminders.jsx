import React, { useState } from 'react';
import {
  BellRing,
  Plus,
  Calendar,
  Clock,
  CheckCircle,
  Trash2,
  AlertCircle,
  Filter,
  Check
} from 'lucide-react';

export default function Reminders({
  reminders,
  onAddReminder,
  onToggleReminder,
  onDeleteReminder,
  courses
}) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterType, setFilterType] = useState('ALL');

  const [newTitle, setNewTitle] = useState('');
  const [newCourseCode, setNewCourseCode] = useState('GST107');
  const [newType, setNewType] = useState('TMA');
  const [newDate, setNewDate] = useState('');
  const [newPriority, setNewPriority] = useState('High');
  const [newNote, setNewNote] = useState('');

  const filteredReminders = reminders.filter(r => {
    if (filterType === 'TMA') return r.type === 'TMA';
    if (filterType === 'EXAM') return r.type === 'Exam Prep';
    return true;
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newTitle && newDate) {
      onAddReminder({
        id: `rem-${Date.now()}`,
        title: newTitle,
        courseCode: newCourseCode,
        type: newType,
        date: newDate,
        time: '23:59',
        priority: newPriority,
        completed: false,
        note: newNote
      });

      // Reset
      setNewTitle('');
      setNewDate('');
      setNewNote('');
      setShowAddModal(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '950px', margin: '0 auto' }}>

      {/* Header & Controls */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BellRing size={24} color="var(--noun-green-primary)" />
              TMA & Exam Schedule Reminders
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Stay organized with Tutor-Marked Assignment deadlines, live facilitation, and exam count-downs.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              style={{ padding: '0.55rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            >
              <option value="ALL">All Deadlines</option>
              <option value="TMA">TMA Submissions Only</option>
              <option value="EXAM">Exam Prep Only</option>
            </select>

            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary"
            >
              <Plus size={16} /> Add Custom Reminder
            </button>
          </div>
        </div>
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(15,23,42,0.6)',
          backdropFilter: 'blur(3px)',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          padding: '1rem'
        }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', backgroundColor: '#ffffff' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1rem' }}>Create Study Reminder</h3>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Title</label>
                <input
                  type="text"
                  placeholder="e.g. GST107 TMA 2 Final Submission"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Course Code</label>
                  <select
                    value={newCourseCode}
                    onChange={(e) => setNewCourseCode(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    {courses.map(c => (
                      <option key={c.code} value={c.code}>{c.code}</option>
                    ))}
                    <option value="General">General / All</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Type</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="TMA">TMA Deadline</option>
                    <option value="Facilitation">Virtual Facilitation</option>
                    <option value="Exam Prep">Exam Prep</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Due Date</label>
                  <input
                    type="date"
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    required
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Priority</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value)}
                    style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                  >
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Note / Instructions</label>
                <textarea
                  rows={3}
                  placeholder="Additional instructions..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
                <button type="submit" className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  Save Reminder
                </button>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn-outline">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Reminders Cards List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {filteredReminders.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <BellRing size={40} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
            <h3>No active reminders found</h3>
          </div>
        ) : (
          filteredReminders.map((item) => {
            const isHigh = item.priority === 'High';
            return (
              <div
                key={item.id}
                className="card"
                style={{
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  gap: '1.25rem',
                  opacity: item.completed ? 0.6 : 1,
                  borderLeft: `5px solid ${isHigh ? '#e11d48' : '#2563eb'}`,
                  backgroundColor: item.completed ? '#f8fafc' : '#ffffff'
                }}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <button
                    onClick={() => onToggleReminder(item.id)}
                    style={{
                      width: '26px',
                      height: '26px',
                      borderRadius: '50%',
                      border: item.completed ? 'none' : '2px solid #cbd5e1',
                      backgroundColor: item.completed ? '#16a34a' : 'transparent',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center',
                      marginTop: '2px',
                      cursor: 'pointer'
                    }}
                  >
                    {item.completed && <Check size={16} />}
                  </button>

                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.25rem' }}>
                      <span className="badge badge-green">{item.courseCode}</span>
                      <span className={`badge ${isHigh ? 'badge-gold' : 'badge-blue'}`}>{item.type}</span>
                      {isHigh && (
                        <span style={{ fontSize: '0.72rem', color: '#e11d48', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                          <AlertCircle size={12} /> High Priority
                        </span>
                      )}
                    </div>

                    <h3 style={{
                      fontSize: '1.05rem',
                      fontWeight: 700,
                      textDecoration: item.completed ? 'line-through' : 'none',
                      color: '#0f172a'
                    }}>
                      {item.title}
                    </h3>

                    {item.note && (
                      <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                        {item.note}
                      </p>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexShrink: 0 }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#e11d48', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Calendar size={14} /> {item.date}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.2rem', justifyContent: 'flex-end', marginTop: '0.1rem' }}>
                      <Clock size={12} /> {item.time}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteReminder(item.id)}
                    style={{ color: '#94a3b8', padding: '0.4rem' }}
                    title="Delete Reminder"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
