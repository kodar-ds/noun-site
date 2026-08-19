import React, { useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  BookOpen,
  Download,
  ZoomIn,
  ZoomOut,
  Edit3,
  Check,
  Sparkles
} from 'lucide-react';

export default function PdfViewerModal({ pdf, onClose }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [bookmarked, setBookmarked] = useState(false);
  const [userNote, setUserNote] = useState('');
  const [savedNotes, setSavedNotes] = useState([
    { id: 1, page: 1, text: 'Important definition for TMA 1 preparation!' }
  ]);
  const [isAddingNote, setIsAddingNote] = useState(false);

  if (!pdf) return null;

  const handleAddNote = () => {
    if (userNote.trim()) {
      setSavedNotes(prev => [...prev, { id: Date.now(), page: currentPage, text: userNote.trim() }]);
      setUserNote('');
      setIsAddingNote(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.75)',
      backdropFilter: 'blur(4px)',
      zIndex: 50,
      display: 'flex',
      alignItems: 'center',
      justify: 'center',
      padding: '1rem'
    }}>
      <div style={{
        backgroundColor: '#ffffff',
        borderRadius: 'var(--radius-lg)',
        width: '100%',
        maxWidth: '1000px',
        height: '90vh',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-lg)',
        overflow: 'hidden'
      }}>

        {/* Modal Header */}
        <div style={{
          backgroundColor: '#006633',
          color: '#ffffff',
          padding: '1rem 1.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          gap: '1rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', overflow: 'hidden' }}>
            <BookOpen size={22} color="#f59e0b" />
            <div style={{ overflow: 'hidden' }}>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <span className="badge badge-gold" style={{ fontSize: '0.7rem' }}>{pdf.courseCode}</span>
                <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>{pdf.category}</span>
              </div>
              <h2 style={{ fontSize: '1.05rem', fontWeight: 700, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                {pdf.title}
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
            <button
              onClick={() => setBookmarked(!bookmarked)}
              style={{
                color: bookmarked ? '#f59e0b' : '#ffffff',
                display: 'flex',
                alignItems: 'center',
                gap: '0.3rem',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <Bookmark size={18} fill={bookmarked ? "#f59e0b" : "none"} />
              {bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <button
              id="btn-close-pdf"
              aria-label="Close PDF Viewer"
              onClick={onClose}
              style={{ color: '#ffffff', padding: '0.3rem', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.15)', cursor: 'pointer' }}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Toolbar Controls */}
        <div style={{
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          padding: '0.6rem 1.5rem',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          fontSize: '0.85rem'
        }}>
          {/* Page Navigation */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              className="btn-outline"
              style={{ padding: '0.35rem 0.65rem', opacity: currentPage <= 1 ? 0.5 : 1 }}
            >
              <ChevronLeft size={16} /> Prev
            </button>
            <span style={{ fontWeight: 600 }}>
              Page {currentPage} of {pdf.pages}
            </span>
            <button
              disabled={currentPage >= pdf.pages}
              onClick={() => setCurrentPage(p => Math.min(pdf.pages, p + 1))}
              className="btn-outline"
              style={{ padding: '0.35rem 0.65rem', opacity: currentPage >= pdf.pages ? 0.5 : 1 }}
            >
              Next <ChevronRight size={16} />
            </button>
          </div>

          {/* Zoom controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={() => setZoomLevel(z => Math.max(75, z - 25))}
              className="btn-outline" style={{ padding: '0.35rem 0.65rem' }}
            >
              <ZoomOut size={16} />
            </button>
            <span style={{ fontWeight: 600, width: '45px', textAlign: 'center' }}>{zoomLevel}%</span>
            <button
              onClick={() => setZoomLevel(z => Math.min(150, z + 25))}
              className="btn-outline" style={{ padding: '0.35rem 0.65rem' }}
            >
              <ZoomIn size={16} />
            </button>
          </div>

          {/* Notes Toggle */}
          <button
            onClick={() => setIsAddingNote(!isAddingNote)}
            className="btn-secondary"
            style={{ padding: '0.35rem 0.75rem', fontSize: '0.82rem' }}
          >
            <Edit3 size={16} /> {isAddingNote ? 'Close Notes' : 'Add Study Note'}
          </button>
        </div>

        {/* Modal Body / Viewer */}
        <div style={{ flex: 1, display: 'flex', overflow: 'hidden', backgroundColor: '#e2e8f0' }}>

          {/* Document Content Simulation Viewport */}
          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '2rem',
            display: 'flex',
            justify: 'center',
            alignItems: 'flex-start'
          }}>
            <div style={{
              backgroundColor: '#ffffff',
              width: `${(zoomLevel / 100) * 100}%`,
              maxWidth: '750px',
              minHeight: '800px',
              padding: '3rem',
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              borderRadius: '4px',
              fontFamily: 'serif',
              lineHeight: 1.7,
              color: '#1e293b'
            }}>
              <div style={{ borderBottom: '2px solid #006633', paddingBottom: '0.75rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', fontFamily: 'sans-serif', fontWeight: 700, color: 'var(--noun-green-primary)' }}>
                  NATIONAL OPEN UNIVERSITY OF NIGERIA
                </span>
                <span style={{ fontSize: '0.8rem', fontFamily: 'sans-serif', color: 'var(--text-muted)' }}>
                  Module Page {currentPage}
                </span>
              </div>

              <h2 style={{ fontSize: '1.4rem', fontFamily: 'sans-serif', fontWeight: 800, color: '#0f172a', marginBottom: '1rem' }}>
                {pdf.courseCode}: Chapter {currentPage} - Core Concepts
              </h2>

              <p style={{ marginBottom: '1.25rem', fontSize: '1.05rem' }}>
                Welcome to Page {currentPage} of <strong>{pdf.title}</strong>. In distance learning at NOUN, self-directed learning requires systematic reading and continuous self-assessment.
              </p>

              <div style={{ backgroundColor: '#f0fdf4', borderLeft: '4px solid #006633', padding: '1rem', borderRadius: '0 8px 8px 0', margin: '1.5rem 0', fontFamily: 'sans-serif', fontSize: '0.95rem' }}>
                <strong>Key Learning Objective:</strong> Understand the foundational framework of {pdf.courseCode} and prepare effectively for Tutor-Marked Assignments (TMAs).
              </div>

              <p style={{ marginBottom: '1.25rem', fontSize: '1.05rem' }}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>

              <p style={{ marginBottom: '1.25rem', fontSize: '1.05rem' }}>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>

              <div style={{ marginTop: '3rem', borderTop: '1px solid #e2e8f0', paddingTop: '1rem', fontSize: '0.8rem', fontFamily: 'sans-serif', color: 'var(--text-muted)', textAlign: 'center' }}>
                NOUN e-Learning Portal • {pdf.uploadedBy}
              </div>
            </div>
          </div>

          {/* Right Side Panel: Study Notes */}
          {(isAddingNote || savedNotes.length > 0) && (
            <div style={{
              width: '300px',
              backgroundColor: '#ffffff',
              borderLeft: '1px solid #e2e8f0',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              overflowY: 'auto'
            }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Edit3 size={18} color="var(--noun-green-primary)" /> Study Notes
              </h3>

              {isAddingNote && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <textarea
                    rows={4}
                    placeholder={`Note for Page ${currentPage}...`}
                    value={userNote}
                    onChange={(e) => setUserNote(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      fontSize: '0.85rem'
                    }}
                  />
                  <button
                    onClick={handleAddNote}
                    className="btn-primary"
                    style={{ fontSize: '0.8rem', padding: '0.4rem 0.75rem', justifyContent: 'center' }}
                  >
                    <Check size={14} /> Save Note
                  </button>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {savedNotes.map((note) => (
                  <div key={note.id} style={{
                    padding: '0.75rem',
                    backgroundColor: '#fef3c7',
                    borderRadius: '8px',
                    borderLeft: '3px solid #f59e0b',
                    fontSize: '0.82rem'
                  }}>
                    <div style={{ fontWeight: 700, color: '#b45309', marginBottom: '0.2rem' }}>
                      Page {note.page} Note
                    </div>
                    <div style={{ color: '#1e293b' }}>{note.text}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
