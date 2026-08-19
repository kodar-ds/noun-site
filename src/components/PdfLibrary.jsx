import React, { useState } from 'react';
import {
  FileText,
  Search,
  Download,
  Eye,
  Filter,
  BookOpen,
  Sparkles,
  CheckCircle,
  Clock
} from 'lucide-react';

export default function PdfLibrary({ pdfs, onSelectPdf, courses }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Main Courseware', 'Past Questions', 'Summary Note', 'TMA Guide'];

  const filteredPdfs = pdfs.filter((pdf) => {
    const matchesSearch = pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pdf.courseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pdf.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === 'ALL' || pdf.courseCode === selectedCourse;
    const matchesCategory = selectedCategory === 'ALL' || pdf.category === selectedCategory;
    return matchesSearch && matchesCourse && matchesCategory;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

      {/* Title & Search Filter */}
      <div className="card" style={{ backgroundColor: '#ffffff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <BookOpen size={26} color="var(--noun-green-primary)" />
              NOUN Courseware & PDF Library
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Access official course materials, past question papers, and study guides uploaded for students.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span className="badge badge-green" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}>
              {filteredPdfs.length} Documents Available
            </span>
          </div>
        </div>

        {/* Search Bar & Category Filters */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search by course code, keyword, or title (e.g. GST107, OSI Model, TMA)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.7rem 1rem 0.7rem 2.5rem',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              <Filter size={16} /> Course:
            </div>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              style={{ padding: '0.4rem 0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="ALL">All Courses</option>
              {courses.map(c => (
                <option key={c.code} value={c.code}>{c.code} - {c.title}</option>
              ))}
            </select>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)', marginLeft: '0.5rem' }}>
              Category:
            </div>
            <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '20px',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    backgroundColor: selectedCategory === cat ? 'var(--noun-green-primary)' : '#f1f5f9',
                    color: selectedCategory === cat ? '#ffffff' : 'var(--text-secondary)',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PDF Materials Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
        gap: '1.25rem'
      }}>
        {filteredPdfs.length === 0 ? (
          <div className="card" style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem' }}>
            <FileText size={48} color="var(--text-muted)" style={{ margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No PDF materials match your filters</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: '0.25rem' }}>
              Try searching for a different course code or resetting your filters.
            </p>
          </div>
        ) : (
          filteredPdfs.map((pdf) => (
            <div key={pdf.id} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <span className="badge badge-green">{pdf.courseCode}</span>
                  <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>{pdf.category}</span>
                </div>

                <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem', lineHeight: 1.3 }}>
                  {pdf.title}
                </h3>

                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1rem' }}>
                  {pdf.summary}
                </p>
              </div>

              <div>
                <div style={{
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  fontSize: '0.78rem',
                  color: 'var(--text-muted)',
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '0.75rem',
                  marginBottom: '1rem'
                }}>
                  <span>{pdf.pages} Pages • {pdf.fileSize}</span>
                  <span>{pdf.downloads} Downloads</span>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    onClick={() => onSelectPdf(pdf)}
                    className="btn-primary"
                    style={{ flex: 1, justifyContent: 'center', fontSize: '0.82rem' }}
                  >
                    <Eye size={16} /> Read Online
                  </button>
                  <a
                    href="#download"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(`Simulated Download starting for: ${pdf.title}`);
                    }}
                    className="btn-outline"
                    style={{ padding: '0.65rem', justifyContent: 'center' }}
                    title="Download PDF"
                  >
                    <Download size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
}
