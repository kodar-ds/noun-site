import React, { useState } from 'react';
import {
  Layers,
  RotateCw,
  Check,
  X,
  Sparkles,
  BookOpen,
  Filter
} from 'lucide-react';

export default function Flashcards({ flashcards, courses }) {
  const [selectedCourse, setSelectedCourse] = useState('ALL');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [cardsState, setCardsState] = useState(flashcards);

  const filteredCards = cardsState.filter(card =>
    selectedCourse === 'ALL' || card.courseCode === selectedCourse
  );

  const activeCard = filteredCards[currentIdx] || filteredCards[0];

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIdx(idx => (idx + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIdx(idx => (idx - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleToggleMastery = (cardId, newMastery) => {
    setCardsState(prev => prev.map(c => c.id === cardId ? { ...c, mastery: newMastery } : c));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '850px', margin: '0 auto' }}>

      {/* Header */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Layers size={24} color="var(--noun-green-primary)" />
              Smart Revision Flashcards
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Interactive study cards for quick memory retention and exam formulas.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Filter size={16} color="var(--text-secondary)" />
            <select
              value={selectedCourse}
              onChange={(e) => {
                setSelectedCourse(e.target.value);
                setCurrentIdx(0);
                setIsFlipped(false);
              }}
              style={{ padding: '0.5rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            >
              <option value="ALL">All Course Decks</option>
              {courses.map(c => (
                <option key={c.code} value={c.code}>{c.code}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Flashcard Card Container */}
      {filteredCards.length > 0 && activeCard ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'center' }}>

          <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            Card {currentIdx + 1} of {filteredCards.length}
          </div>

          {/* Flip Container */}
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            style={{
              width: '100%',
              minHeight: '320px',
              backgroundColor: isFlipped ? '#006633' : '#ffffff',
              color: isFlipped ? '#ffffff' : 'var(--text-primary)',
              borderRadius: 'var(--radius-lg)',
              border: isFlipped ? 'none' : '2px solid #e2e8f0',
              boxShadow: 'var(--shadow-md)',
              padding: '2.5rem',
              display: 'flex',
              flexDirection: 'column',
              justify: 'space-between',
              alignItems: 'center',
              textAlign: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              position: 'relative'
            }}
          >
            {/* Top Bar */}
            <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className={`badge ${isFlipped ? 'badge-gold' : 'badge-green'}`}>
                {activeCard.courseCode}
              </span>
              <span style={{ fontSize: '0.78rem', opacity: 0.85, fontWeight: 600 }}>
                {isFlipped ? 'Answer / Explanation' : 'Concept / Question'}
              </span>
            </div>

            {/* Content text */}
            <div style={{ padding: '1.5rem 0' }}>
              <h2 style={{
                fontSize: isFlipped ? '1.2rem' : '1.35rem',
                fontWeight: isFlipped ? 500 : 700,
                lineHeight: 1.5,
                color: isFlipped ? '#ffffff' : '#0f172a'
              }}>
                {isFlipped ? activeCard.back : activeCard.front}
              </h2>
            </div>

            {/* Bottom Flip Hint */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontSize: '0.8rem',
              opacity: 0.8,
              fontWeight: 600
            }}>
              <RotateCw size={14} /> Click card to flip ({isFlipped ? 'Show Question' : 'Reveal Answer'})
            </div>
          </div>

          {/* Mastery Rating & Controls */}
          <div style={{
            width: '100%',
            display: 'flex',
            justify: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            padding: '1rem',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-md)',
            border: '1px solid #e2e8f0'
          }}>
            <button onClick={handlePrev} className="btn-outline">
              ← Previous
            </button>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Status:</span>
              <button
                onClick={() => handleToggleMastery(activeCard.id, 'Needs Review')}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '20px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  backgroundColor: activeCard.mastery === 'Needs Review' ? '#fef2f2' : '#f1f5f9',
                  color: activeCard.mastery === 'Needs Review' ? '#dc2626' : 'var(--text-secondary)',
                  border: activeCard.mastery === 'Needs Review' ? '1px solid #fecaca' : '1px solid transparent'
                }}
              >
                Needs Review
              </button>
              <button
                onClick={() => handleToggleMastery(activeCard.id, 'Mastered')}
                style={{
                  padding: '0.4rem 0.8rem',
                  borderRadius: '20px',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  backgroundColor: activeCard.mastery === 'Mastered' ? '#f0fdf4' : '#f1f5f9',
                  color: activeCard.mastery === 'Mastered' ? '#16a34a' : 'var(--text-secondary)',
                  border: activeCard.mastery === 'Mastered' ? '1px solid #bbf7d0' : '1px solid transparent'
                }}
              >
                Mastered
              </button>
            </div>

            <button onClick={handleNext} className="btn-primary">
              Next Card →
            </button>
          </div>

        </div>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
          <Layers size={40} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
          <h3>No flashcards available for this filter</h3>
        </div>
      )}

    </div>
  );
}
