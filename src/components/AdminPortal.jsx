import React, { useState } from 'react';
import {
  ShieldCheck,
  Upload,
  PlusCircle,
  Bell,
  FileText,
  HelpCircle,
  CheckCircle,
  BookOpen
} from 'lucide-react';

export default function AdminPortal({
  onAddPdf,
  onAddQuizQuestion,
  onAddAnnouncement,
  courses
}) {
  const [activeAdminTab, setActiveAdminTab] = useState('pdf');
  const [successMessage, setSuccessMessage] = useState('');

  // PDF Upload Form State
  const [pdfTitle, setPdfTitle] = useState('');
  const [pdfCourseCode, setPdfCourseCode] = useState('GST107');
  const [pdfCategory, setPdfCategory] = useState('Main Courseware');
  const [pdfSummary, setPdfSummary] = useState('');
  const [pdfPages, setPdfPages] = useState(120);

  // Quiz Form State
  const [quizCourseCode, setQuizCourseCode] = useState('GST107');
  const [quizQuestion, setQuizQuestion] = useState('');
  const [optionA, setOptionA] = useState('');
  const [optionB, setOptionB] = useState('');
  const [optionC, setOptionC] = useState('');
  const [optionD, setOptionD] = useState('');
  const [correctOption, setCorrectOption] = useState(0);
  const [quizExplanation, setQuizExplanation] = useState('');

  // Announcement Form State
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState('Academic');
  const [annContent, setAnnContent] = useState('');
  const [annImportant, setAnnImportant] = useState(false);

  const triggerSuccess = (msg) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3500);
  };

  const handlePdfSubmit = (e) => {
    e.preventDefault();
    if (pdfTitle && pdfSummary) {
      onAddPdf({
        id: `pdf-${Date.now()}`,
        title: pdfTitle,
        courseCode: pdfCourseCode,
        category: pdfCategory,
        pages: Number(pdfPages),
        fileSize: '3.4 MB',
        uploadDate: new Date().toISOString().split('T')[0],
        uploadedBy: 'Admin (Academic Directorate)',
        downloads: 0,
        url: '#',
        summary: pdfSummary
      });

      setPdfTitle('');
      setPdfSummary('');
      triggerSuccess('PDF Courseware successfully uploaded and published to student library!');
    }
  };

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    if (quizQuestion && optionA && optionB) {
      onAddQuizQuestion(quizCourseCode, {
        id: Date.now(),
        question: quizQuestion,
        options: [`A. ${optionA}`, `B. ${optionB}`, `C. ${optionC}`, `D. ${optionD}`],
        correctAnswer: Number(correctOption),
        explanation: quizExplanation
      });

      setQuizQuestion('');
      setOptionA('');
      setOptionB('');
      setOptionC('');
      setOptionD('');
      setQuizExplanation('');
      triggerSuccess('New quiz question with explanation added to course module!');
    }
  };

  const handleAnnouncementSubmit = (e) => {
    e.preventDefault();
    if (annTitle && annContent) {
      onAddAnnouncement({
        id: Date.now(),
        title: annTitle,
        category: annCategory,
        date: new Date().toISOString().split('T')[0],
        content: annContent,
        important: annImportant
      });

      setAnnTitle('');
      setAnnContent('');
      triggerSuccess('Portal announcement published to student dashboard!');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>

      {/* Banner */}
      <div className="card" style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
        color: '#ffffff',
        padding: '2rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={28} color="#f59e0b" />
          <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>NOUN Admin & Management Portal</h1>
        </div>
        <p style={{ opacity: 0.85, fontSize: '0.92rem' }}>
          Upload PDF courseware materials, create interactive practice quizzes with step-by-step explanations, and post official announcements.
        </p>
      </div>

      {successMessage && (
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
          <CheckCircle size={20} /> {successMessage}
        </div>
      )}

      {/* Admin Nav Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.5rem' }}>
        <button
          onClick={() => setActiveAdminTab('pdf')}
          style={{
            padding: '0.65rem 1.2rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.9rem',
            backgroundColor: activeAdminTab === 'pdf' ? 'var(--noun-green-primary)' : '#ffffff',
            color: activeAdminTab === 'pdf' ? '#ffffff' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            border: '1px solid #cbd5e1'
          }}
        >
          <Upload size={18} /> Upload PDF Courseware
        </button>

        <button
          onClick={() => setActiveAdminTab('quiz')}
          style={{
            padding: '0.65rem 1.2rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.9rem',
            backgroundColor: activeAdminTab === 'quiz' ? 'var(--noun-green-primary)' : '#ffffff',
            color: activeAdminTab === 'quiz' ? '#ffffff' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            border: '1px solid #cbd5e1'
          }}
        >
          <HelpCircle size={18} /> Add Quiz & Explanations
        </button>

        <button
          onClick={() => setActiveAdminTab('announcement')}
          style={{
            padding: '0.65rem 1.2rem',
            borderRadius: '8px',
            fontWeight: 600,
            fontSize: '0.9rem',
            backgroundColor: activeAdminTab === 'announcement' ? 'var(--noun-green-primary)' : '#ffffff',
            color: activeAdminTab === 'announcement' ? '#ffffff' : 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            border: '1px solid #cbd5e1'
          }}
        >
          <Bell size={18} /> Publish Announcement
        </button>
      </div>

      {/* PDF Upload Form */}
      {activeAdminTab === 'pdf' && (
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Upload size={20} color="var(--noun-green-primary)" />
            Upload PDF Study Material
          </h2>

          <form onSubmit={handlePdfSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Document Title</label>
              <input
                type="text"
                placeholder="e.g. GST107 Course Module 1 - 4 Complete Guide"
                value={pdfTitle}
                onChange={(e) => setPdfTitle(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Course Code</label>
                <select
                  value={pdfCourseCode}
                  onChange={(e) => setPdfCourseCode(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  {courses.map(c => (
                    <option key={c.code} value={c.code}>{c.code} - {c.title}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Category</label>
                <select
                  value={pdfCategory}
                  onChange={(e) => setPdfCategory(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Main Courseware">Main Courseware</option>
                  <option value="Past Questions">Past Questions</option>
                  <option value="Summary Note">Summary Note</option>
                  <option value="TMA Guide">TMA Guide</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Estimated Page Count</label>
                <input
                  type="number"
                  value={pdfPages}
                  onChange={(e) => setPdfPages(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>PDF Summary & Objectives</label>
              <textarea
                rows={3}
                placeholder="Brief summary of key concepts covered in this PDF..."
                value={pdfSummary}
                onChange={(e) => setPdfSummary(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{
              border: '2px dashed #cbd5e1',
              borderRadius: '8px',
              padding: '1.5rem',
              textAlign: 'center',
              backgroundColor: '#f8fafc'
            }}>
              <Upload size={32} color="var(--text-muted)" style={{ margin: '0 auto 0.5rem' }} />
              <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>Drag and drop PDF file here, or click to browse</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Supports .pdf files up to 25MB</div>
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              Publish PDF Courseware
            </button>
          </form>
        </div>
      )}

      {/* Quiz Question Form */}
      {activeAdminTab === 'quiz' && (
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <HelpCircle size={20} color="var(--noun-green-primary)" />
            Add Practice Quiz Question with Explanation
          </h2>

          <form onSubmit={handleQuizSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Target Course</label>
              <select
                value={quizCourseCode}
                onChange={(e) => setQuizCourseCode(e.target.value)}
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              >
                {courses.map(c => (
                  <option key={c.code} value={c.code}>{c.code} - {c.title}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Question Statement</label>
              <textarea
                rows={2}
                placeholder="Enter the quiz question..."
                value={quizQuestion}
                onChange={(e) => setQuizQuestion(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Option A</label>
                <input type="text" value={optionA} onChange={e => setOptionA(e.target.value)} required style={{ width: '100%', padding: '0.55rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Option B</label>
                <input type="text" value={optionB} onChange={e => setOptionB(e.target.value)} required style={{ width: '100%', padding: '0.55rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Option C</label>
                <input type="text" value={optionC} onChange={e => setOptionC(e.target.value)} required style={{ width: '100%', padding: '0.55rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
              <div>
                <label style={{ fontSize: '0.8rem', fontWeight: 600, display: 'block', marginBottom: '0.2rem' }}>Option D</label>
                <input type="text" value={optionD} onChange={e => setOptionD(e.target.value)} required style={{ width: '100%', padding: '0.55rem', borderRadius: '6px', border: '1px solid #cbd5e1' }} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Correct Answer Option</label>
                <select
                  value={correctOption}
                  onChange={(e) => setCorrectOption(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value={0}>Option A</option>
                  <option value={1}>Option B</option>
                  <option value={2}>Option C</option>
                  <option value={3}>Option D</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Step-by-Step Academic Explanation</label>
                <input
                  type="text"
                  placeholder="Explain why this option is correct..."
                  value={quizExplanation}
                  onChange={(e) => setQuizExplanation(e.target.value)}
                  required
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                />
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              Add Question to Quiz Pool
            </button>
          </form>
        </div>
      )}

      {/* Announcement Form */}
      {activeAdminTab === 'announcement' && (
        <div className="card">
          <h2 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Bell size={20} color="var(--noun-green-primary)" />
            Publish Portal Announcement
          </h2>

          <form onSubmit={handleAnnouncementSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Headline Title</label>
              <input
                type="text"
                placeholder="e.g. 2025_1 Semester TMA 2 Opening Date"
                value={annTitle}
                onChange={(e) => setAnnTitle(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Category</label>
                <select
                  value={annCategory}
                  onChange={(e) => setAnnCategory(e.target.value)}
                  style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
                >
                  <option value="Academic">Academic Notice</option>
                  <option value="Exams">Exams & Assessment</option>
                  <option value="Facilitation">Virtual Facilitation</option>
                </select>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
                <input
                  type="checkbox"
                  id="importantCheck"
                  checked={annImportant}
                  onChange={(e) => setAnnImportant(e.target.checked)}
                  style={{ width: '18px', height: '18px' }}
                />
                <label htmlFor="importantCheck" style={{ fontSize: '0.85rem', fontWeight: 600 }}>Mark as Important Banner</label>
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, display: 'block', marginBottom: '0.25rem' }}>Content</label>
              <textarea
                rows={3}
                placeholder="Detailed announcement text..."
                value={annContent}
                onChange={(e) => setAnnContent(e.target.value)}
                required
                style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', marginTop: '0.5rem' }}>
              Publish Announcement
            </button>
          </form>
        </div>
      )}

    </div>
  );
}
