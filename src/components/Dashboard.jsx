import React, { useState } from 'react';
import {
  Flame,
  CheckCircle2,
  Clock,
  FileText,
  BookOpen,
  ArrowRight,
  Bell,
  Award,
  Play,
  TrendingUp,
  Sparkles,
  Quote,
  RefreshCw,
  HeartHandshake
} from 'lucide-react';

const MOTIVATION_QUOTES = [
  {
    quote: "Distance is no barrier to excellence. Every module you complete brings you closer to your degree!",
    author: "NOUN Student Motto"
  },
  {
    quote: "Success in NOUN requires self-discipline. Small daily progress compounds into outstanding exam scores.",
    author: "Academic Wisdom"
  },
  {
    quote: "You don't need a physical lecture hall to excel; your dedication and courseware are your greatest tools.",
    author: "NOUN Scholar"
  },
  {
    quote: "Tackling your TMAs early gives you peace of mind and builds solid foundation for e-Exams.",
    author: "Study Tip"
  },
  {
    quote: "Work, learn, and conquer. Millions of distance learners before you succeeded, and so will you!",
    author: "Daily Inspiration"
  }
];

export default function Dashboard({
  profile,
  courses,
  pdfs,
  quizzes,
  reminders,
  announcements,
  setActiveTab,
  onSelectQuiz
}) {
  const pendingReminders = reminders.filter(r => !r.completed);
  const [quoteIdx, setQuoteIdx] = useState(0);

  const nextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % MOTIVATION_QUOTES.length);
  };

  const currentQuote = MOTIVATION_QUOTES[quoteIdx];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

      {/* Banner / Welcome Header */}
      <div style={{
        background: 'linear-gradient(135deg, #006633 0%, #004d26 100%)',
        borderRadius: 'var(--radius-lg)',
        padding: '2rem',
        color: '#ffffff',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
        boxShadow: 'var(--shadow-md)'
      }}>
        <div style={{ maxWidth: '600px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            backgroundColor: 'rgba(255,255,255,0.15)',
            padding: '0.25rem 0.75rem',
            borderRadius: '20px',
            fontSize: '0.8rem',
            fontWeight: 600,
            marginBottom: '0.75rem'
          }}>
            <HeartHandshake size={14} color="#f59e0b" />
            <span>Built by Students, for NOUN Scholars</span>
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Hello, {profile.name} 👋
          </h1>
          <p style={{ opacity: 0.9, fontSize: '0.95rem', lineHeight: 1.5 }}>
            Faculty of {profile.faculty} • {profile.department} ({profile.level}). Welcome to your student-crafted learning hub designed to make your distance learning smooth and effective!
          </p>
        </div>

        <div style={{
          display: 'flex',
          gap: '1rem',
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: '1rem 1.25rem',
          borderRadius: 'var(--radius-md)',
          backdropFilter: 'blur(10px)'
        }}>
          <div style={{ textAlign: 'center', paddingRight: '1rem', borderRight: '1px solid rgba(255,255,255,0.2)' }}>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, textTransform: 'uppercase' }}>Study Streak</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}>
              <Flame size={20} color="#f59e0b" fill="#f59e0b" />
              {profile.studyStreak} Days
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '0.75rem', opacity: 0.8, textTransform: 'uppercase' }}>Est. CGPA</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>
              {profile.cgpa.split(' ')[0]}
            </div>
          </div>
        </div>
      </div>

      {/* Daily Motivation Card Widget */}
      <div className="card" style={{
        backgroundColor: '#fffbeb',
        border: '1px solid #fde68a',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center',
        gap: '1.5rem',
        flexWrap: 'wrap'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', flex: 1 }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: '#fef3c7',
            color: '#b45309',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            flexShrink: 0
          }}>
            <Quote size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700, color: '#b45309', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Daily Scholar Motivation
            </div>
            <p style={{ fontSize: '1.02rem', fontWeight: 600, color: '#78350f', marginTop: '0.25rem', fontStyle: 'italic', lineHeight: 1.4 }}>
              "{currentQuote.quote}"
            </p>
            <span style={{ fontSize: '0.78rem', color: '#92400e', fontWeight: 600 }}>
              — {currentQuote.author}
            </span>
          </div>
        </div>

        <button
          onClick={nextQuote}
          style={{
            backgroundColor: '#fef3c7',
            color: '#b45309',
            padding: '0.5rem 0.9rem',
            borderRadius: '8px',
            fontSize: '0.8rem',
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            border: '1px solid #fde68a',
            cursor: 'pointer'
          }}
        >
          <RefreshCw size={14} /> Another Quote
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
        gap: '1.25rem'
      }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: '#e6f4ed',
            color: 'var(--noun-green-primary)',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <CheckCircle2 size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Quizzes Completed</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{profile.quizzesCompleted}</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: '#fef3c7',
            color: '#b45309',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <Clock size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Pending TMAs</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              {profile.tmasTotal - profile.tmasSubmitted} of {profile.tmasTotal}
            </div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: '#dbeafe',
            color: '#1d4ed8',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <FileText size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Available Courseware PDFs</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>{pdfs.length} Modules</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            backgroundColor: '#f3e8ff',
            color: '#6b21a8',
            display: 'flex',
            alignItems: 'center',
            justify: 'center'
          }}>
            <Award size={24} />
          </div>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Total Registered Units</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800 }}>14 Units</div>
          </div>
        </div>
      </div>

      {/* 2 Column Main Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '1.5rem'
      }}>
        {/* Left Column: Registered Courses Progress & Quizzes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Active Registered Courses */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <BookOpen size={20} color="var(--noun-green-primary)" />
                My Enrolled Courses (2025_1)
              </h2>
              <button
                onClick={() => setActiveTab('pdfs')}
                style={{ fontSize: '0.85rem', color: 'var(--noun-green-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                View PDFs <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {courses.map((course) => (
                <div key={course.code} style={{
                  padding: '1rem',
                  border: '1px solid #f1f5f9',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#f8fafc'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <div>
                      <span className="badge" style={{ backgroundColor: course.color + '20', color: course.color, marginBottom: '0.25rem' }}>
                        {course.code} • {course.units} Units
                      </span>
                      <h3 style={{ fontSize: '0.95rem', fontWeight: 700, marginTop: '0.25rem' }}>{course.title}</h3>
                      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Instructor: {course.instructor}</p>
                    </div>
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
                      {course.progress}%
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                    <div style={{
                      width: `${course.progress}%`,
                      height: '100%',
                      backgroundColor: course.color,
                      borderRadius: '4px'
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Practice Quizzes Quick Access */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={20} color="var(--noun-green-primary)" />
                Recommended Practice Quizzes
              </h2>
              <button
                onClick={() => setActiveTab('quizzes')}
                style={{ fontSize: '0.85rem', color: 'var(--noun-green-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                All Quizzes <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {quizzes.map((quiz) => (
                <div key={quiz.id} style={{
                  padding: '1rem',
                  border: '1px solid #e2e8f0',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justify: 'space-between',
                  alignItems: 'center',
                  gap: '1rem',
                  backgroundColor: '#ffffff'
                }}>
                  <div>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.2rem' }}>
                      <span className="badge badge-green">{quiz.courseCode}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{quiz.questions.length} Questions</span>
                    </div>
                    <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>{quiz.title}</h4>
                  </div>
                  <button
                    onClick={() => {
                      onSelectQuiz(quiz);
                      setActiveTab('quizzes');
                    }}
                    className="btn-primary"
                    style={{ padding: '0.45rem 0.85rem', fontSize: '0.8rem', flexShrink: 0 }}
                  >
                    <Play size={14} /> Start Quiz
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column: Reminders & Portal Announcements */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Upcoming TMA / Exam Reminders */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Clock size={20} color="#b45309" />
                Upcoming Deadlines & Schedules
              </h2>
              <button
                onClick={() => setActiveTab('reminders')}
                style={{ fontSize: '0.85rem', color: 'var(--noun-green-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                Manage <ArrowRight size={14} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {pendingReminders.length === 0 ? (
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No upcoming reminders!</p>
              ) : (
                pendingReminders.slice(0, 3).map((item) => (
                  <div key={item.id} style={{
                    padding: '0.85rem',
                    borderLeft: `4px solid ${item.priority === 'High' ? '#e11d48' : '#2563eb'}`,
                    backgroundColor: '#f8fafc',
                    borderRadius: '0 8px 8px 0'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{item.courseCode} • {item.type}</span>
                      <span style={{ fontSize: '0.72rem', color: '#e11d48', fontWeight: 600 }}>Due: {item.date}</span>
                    </div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600, marginTop: '0.2rem' }}>
                      {item.title}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Official NOUN Announcements */}
          <div className="card">
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Bell size={20} color="var(--noun-green-primary)" />
              Portal Announcements
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {announcements.map((ann) => (
                <div key={ann.id} style={{
                  padding: '1rem',
                  border: '1px solid #f1f5f9',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: ann.important ? '#fefce8' : '#ffffff',
                  borderColor: ann.important ? '#fef08a' : '#f1f5f9'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <span className={`badge ${ann.important ? 'badge-gold' : 'badge-blue'}`}>
                      {ann.category}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ann.date}</span>
                  </div>
                  <h4 style={{ fontSize: '0.92rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                    {ann.title}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {ann.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
