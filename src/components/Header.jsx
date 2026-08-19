import React from 'react';
import {
  GraduationCap,
  LayoutDashboard,
  BookOpen,
  HelpCircle,
  Layers,
  BellRing,
  User,
  ShieldCheck,
  Search
} from 'lucide-react';

export default function Header({ activeTab, setActiveTab, profile, role, setRole }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'pdfs', label: 'PDF Library', icon: BookOpen },
    { id: 'quizzes', label: 'Quizzes', icon: HelpCircle },
    { id: 'flashcards', label: 'Flashcards', icon: Layers },
    { id: 'reminders', label: 'Reminders', icon: BellRing },
    { id: 'profile', label: 'My Profile', icon: User },
  ];

  return (
    <header style={{
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e2e8f0',
      position: 'sticky',
      top: 0,
      zIndex: 40,
      boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
    }}>
      {/* Top green brand bar */}
      <div style={{
        backgroundColor: 'var(--noun-green-primary)',
        color: '#ffffff',
        padding: '0.4rem 1.5rem',
        fontSize: '0.8rem',
        display: 'flex',
        justify: 'space-between',
        alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 500 }}>
          <span>NATIONAL OPEN UNIVERSITY OF NIGERIA</span>
          <span style={{ opacity: 0.6 }}>|</span>
          <span style={{ opacity: 0.9 }}>Work & Learn e-Portal</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#fef3c7', fontWeight: 600 }}>Semester: 2025_1</span>
          <button
            onClick={() => setRole(role === 'student' ? 'admin' : 'student')}
            style={{
              backgroundColor: role === 'admin' ? '#f59e0b' : 'rgba(255,255,255,0.2)',
              color: role === 'admin' ? '#000000' : '#ffffff',
              padding: '0.2rem 0.6rem',
              borderRadius: '4px',
              fontSize: '0.75rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              cursor: 'pointer'
            }}
          >
            <ShieldCheck size={14} />
            {role === 'admin' ? 'Switch to Student View' : 'Switch to Admin Portal'}
          </button>
        </div>
      </div>

      {/* Main Nav Bar */}
      <div style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '0.75rem 1.5rem',
        display: 'flex',
        alignItems: 'center',
        justify: 'space-between',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        {/* Brand Logo & Name */}
        <div
          onClick={() => setActiveTab('dashboard')}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer' }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            backgroundColor: 'var(--noun-green-primary)',
            display: 'flex',
            alignItems: 'center',
            justify: 'center',
            color: '#ffffff',
            boxShadow: '0 2px 6px rgba(0,102,51,0.3)'
          }}>
            <GraduationCap size={26} />
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--noun-green-primary)', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
              NOUN <span style={{ color: 'var(--noun-gold)' }}>e-Learn</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 500 }}>
              Interactive Smart Learning Portal
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', gap: '0.35rem', overflowX: 'auto', paddingBottom: '0.2rem' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.55rem 0.9rem',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? 600 : 500,
                  color: isActive ? 'var(--noun-green-primary)' : 'var(--text-secondary)',
                  backgroundColor: isActive ? 'var(--noun-green-light)' : 'transparent',
                  transition: 'all 0.15s ease',
                  border: isActive ? '1px solid rgba(0,102,51,0.15)' : '1px solid transparent'
                }}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </button>
            );
          })}

          {role === 'admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.55rem 0.9rem',
                borderRadius: '8px',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#b45309',
                backgroundColor: 'var(--noun-gold-light)',
                border: '1px solid #fde68a'
              }}
            >
              <ShieldCheck size={18} />
              <span>Admin Panel</span>
            </button>
          )}
        </nav>

        {/* User Mini Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {profile.name}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {profile.matricNo}
            </div>
          </div>
          <img
            src={profile.avatar}
            alt={profile.name}
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid var(--noun-green-primary)'
            }}
          />
        </div>
      </div>
    </header>
  );
}
