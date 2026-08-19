import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Profile from './components/Profile';
import PdfLibrary from './components/PdfLibrary';
import PdfViewerModal from './components/PdfViewerModal';
import QuizRunner from './components/QuizRunner';
import Flashcards from './components/Flashcards';
import Reminders from './components/Reminders';
import AdminPortal from './components/AdminPortal';

import {
  INITIAL_PROFILE,
  INITIAL_ANNOUNCEMENTS,
  INITIAL_COURSES,
  INITIAL_PDFS,
  INITIAL_QUIZZES,
  INITIAL_FLASHCARDS,
  INITIAL_REMINDERS
} from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [role, setRole] = useState('student'); // 'student' or 'admin'

  // App Global State
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [announcements, setAnnouncements] = useState(INITIAL_ANNOUNCEMENTS);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [pdfs, setPdfs] = useState(INITIAL_PDFS);
  const [quizzes, setQuizzes] = useState(INITIAL_QUIZZES);
  const [flashcards, setFlashcards] = useState(INITIAL_FLASHCARDS);
  const [reminders, setReminders] = useState(INITIAL_REMINDERS);

  // Active Selected Item States
  const [activePdfModal, setActivePdfModal] = useState(null);
  const [activeQuizRunner, setActiveQuizRunner] = useState(null);

  // State Handlers
  const handleUpdateProfile = (updated) => {
    setProfile(updated);
  };

  const handleAddPdf = (newPdf) => {
    setPdfs(prev => [newPdf, ...prev]);
  };

  const handleAddQuizQuestion = (courseCode, newQuestion) => {
    setQuizzes(prev => prev.map(q => {
      if (q.courseCode === courseCode) {
        return {
          ...q,
          questions: [...q.questions, newQuestion]
        };
      }
      return q;
    }));
  };

  const handleAddAnnouncement = (newAnn) => {
    setAnnouncements(prev => [newAnn, ...prev]);
  };

  const handleAddReminder = (newRem) => {
    setReminders(prev => [newRem, ...prev]);
  };

  const handleToggleReminder = (id) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
  };

  const handleDeleteReminder = (id) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  return (
    <div className="app-container">
      {/* Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        profile={profile}
        role={role}
        setRole={setRole}
      />

      {/* Main View Area */}
      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard
            profile={profile}
            courses={courses}
            pdfs={pdfs}
            quizzes={quizzes}
            reminders={reminders}
            announcements={announcements}
            setActiveTab={setActiveTab}
            onSelectQuiz={(quiz) => setActiveQuizRunner(quiz)}
          />
        )}

        {activeTab === 'profile' && (
          <Profile
            profile={profile}
            courses={courses}
            onUpdateProfile={handleUpdateProfile}
          />
        )}

        {activeTab === 'pdfs' && (
          <PdfLibrary
            pdfs={pdfs}
            courses={courses}
            onSelectPdf={(pdf) => setActivePdfModal(pdf)}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizRunner
            quizzes={quizzes}
            activeQuiz={activeQuizRunner}
            onSelectQuiz={(quiz) => setActiveQuizRunner(quiz)}
          />
        )}

        {activeTab === 'flashcards' && (
          <Flashcards
            flashcards={flashcards}
            courses={courses}
          />
        )}

        {activeTab === 'reminders' && (
          <Reminders
            reminders={reminders}
            courses={courses}
            onAddReminder={handleAddReminder}
            onToggleReminder={handleToggleReminder}
            onDeleteReminder={handleDeleteReminder}
          />
        )}

        {activeTab === 'admin' && (
          <AdminPortal
            courses={courses}
            onAddPdf={handleAddPdf}
            onAddQuizQuestion={handleAddQuizQuestion}
            onAddAnnouncement={handleAddAnnouncement}
          />
        )}
      </main>

      {/* PDF Modal Reader Overlay */}
      {activePdfModal && (
        <PdfViewerModal
          pdf={activePdfModal}
          onClose={() => setActivePdfModal(null)}
        />
      )}

      {/* Footer */}
      <footer style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e2e8f0',
        padding: '1.5rem',
        textAlign: 'center',
        marginTop: '3rem',
        fontSize: '0.85rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <strong>National Open University of Nigeria (NOUN)</strong> • Smart e-Learning Portal
          </div>
          <div>
            Designed for Distance Learners • 2025 Semester
          </div>
        </div>
      </footer>
    </div>
  );
}
