import React, { useState, useEffect } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  RotateCcw,
  Lightbulb,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function QuizRunner({ quizzes, activeQuiz, onSelectQuiz }) {
  const [selectedQuiz, setSelectedQuiz] = useState(activeQuiz || quizzes[0]);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);

  useEffect(() => {
    if (activeQuiz) {
      setSelectedQuiz(activeQuiz);
      setCurrentQuestionIdx(0);
      setSelectedAnswers({});
      setQuizSubmitted(false);
    }
  }, [activeQuiz]);

  const questions = selectedQuiz ? selectedQuiz.questions : [];
  const currentQuestion = questions[currentQuestionIdx];

  const handleOptionSelect = (optionIdx) => {
    if (!quizSubmitted) {
      setSelectedAnswers(prev => ({
        ...prev,
        [currentQuestionIdx]: optionIdx
      }));
    }
  };

  const handleCalculateScore = () => {
    let score = 0;
    questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctAnswer) {
        score += 1;
      }
    });
    return score;
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    const finalScore = handleCalculateScore();
    if (finalScore === questions.length) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setCurrentQuestionIdx(0);
  };

  if (!selectedQuiz) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '900px', margin: '0 auto' }}>

      {/* Quiz Selector Header */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <HelpCircle size={24} color="var(--noun-green-primary)" />
              NOUN Practice Quizzes & Self-Assessment
            </h1>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Test your knowledge with instant step-by-step academic explanations for each answer.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Quiz:</span>
            <select
              value={selectedQuiz.id}
              onChange={(e) => {
                const found = quizzes.find(q => q.id === e.target.value);
                if (found) {
                  onSelectQuiz(found);
                  setSelectedQuiz(found);
                  setCurrentQuestionIdx(0);
                  setSelectedAnswers({});
                  setQuizSubmitted(false);
                }
              }}
              style={{ padding: '0.5rem 0.8rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '0.85rem' }}
            >
              {quizzes.map(q => (
                <option key={q.id} value={q.id}>{q.title}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{
          padding: '1rem',
          backgroundColor: '#f8fafc',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          justify: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div>
            <span className="badge badge-green" style={{ marginRight: '0.5rem' }}>{selectedQuiz.courseCode}</span>
            <strong style={{ fontSize: '0.95rem' }}>{selectedQuiz.title}</strong>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={16} /> {selectedQuiz.timeLimitMinutes} Mins
            </span>
            <span>•</span>
            <span>{questions.length} Questions</span>
          </div>
        </div>
      </div>

      {/* Quiz Runner / Active Question Card */}
      {!quizSubmitted ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Progress bar */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', fontWeight: 600, marginBottom: '0.4rem' }}>
              <span>Question {currentQuestionIdx + 1} of {questions.length}</span>
              <span style={{ color: 'var(--noun-green-primary)' }}>
                {Math.round(((currentQuestionIdx + 1) / questions.length) * 100)}% Completed
              </span>
            </div>
            <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
              <div style={{
                width: `${((currentQuestionIdx + 1) / questions.length) * 100}%`,
                height: '100%',
                backgroundColor: 'var(--noun-green-primary)',
                transition: 'width 0.2s ease'
              }} />
            </div>
          </div>

          {/* Question text */}
          <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.4 }}>
            {currentQuestion.question}
          </div>

          {/* Options List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswers[currentQuestionIdx] === idx;
              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  style={{
                    textAlign: 'left',
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    border: isSelected ? '2px solid var(--noun-green-primary)' : '1px solid #cbd5e1',
                    backgroundColor: isSelected ? 'var(--noun-green-light)' : '#ffffff',
                    fontWeight: isSelected ? 600 : 400,
                    fontSize: '0.92rem',
                    color: isSelected ? 'var(--noun-green-dark)' : 'var(--text-primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease'
                  }}
                >
                  <span>{option}</span>
                  {isSelected && (
                    <div style={{
                      width: '22px',
                      height: '22px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--noun-green-primary)',
                      color: '#ffffff',
                      display: 'flex',
                      alignItems: 'center',
                      justify: 'center'
                    }}>
                      <Check size={14} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Navigation & Submit controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid #f1f5f9' }}>
            <button
              disabled={currentQuestionIdx === 0}
              onClick={() => setCurrentQuestionIdx(idx => idx - 1)}
              className="btn-outline"
              style={{ opacity: currentQuestionIdx === 0 ? 0.5 : 1 }}
            >
              <ArrowLeft size={16} /> Previous
            </button>

            {currentQuestionIdx < questions.length - 1 ? (
              <button
                onClick={() => setCurrentQuestionIdx(idx => idx + 1)}
                className="btn-primary"
              >
                Next Question <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={handleSubmitQuiz}
                className="btn-primary"
                style={{ backgroundColor: '#f59e0b', color: '#000000', fontWeight: 700 }}
              >
                Submit Quiz <Sparkles size={16} />
              </button>
            )}
          </div>

        </div>
      ) : (
        /* Quiz Results Breakdown & Explanations */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Result Header Banner */}
          <div className="card" style={{
            textAlign: 'center',
            padding: '2.5rem 1.5rem',
            backgroundColor: '#ffffff',
            border: '2px solid var(--noun-green-primary)'
          }}>
            <Award size={48} color="var(--noun-green-primary)" style={{ margin: '0 auto 1rem' }} />
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Quiz Completed!</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
              Here is your performance breakdown for <strong>{selectedQuiz.title}</strong>
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1rem',
              backgroundColor: '#f0fdf4',
              padding: '0.85rem 1.5rem',
              borderRadius: 'var(--radius-md)',
              margin: '1.5rem 0',
              border: '1px solid #bbf7d0'
            }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--noun-green-primary)' }}>
                {handleCalculateScore()} / {questions.length}
              </span>
              <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                ({Math.round((handleCalculateScore() / questions.length) * 100)}% Score)
              </span>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
              <button onClick={handleResetQuiz} className="btn-secondary">
                <RotateCcw size={16} /> Retake Quiz
              </button>
            </div>
          </div>

          {/* Detailed Question Explanations */}
          <div className="card">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lightbulb size={22} color="#f59e0b" /> Step-by-Step Answer Explanations
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {questions.map((q, idx) => {
                const userChoice = selectedAnswers[idx];
                const isCorrect = userChoice === q.correctAnswer;

                return (
                  <div key={q.id} style={{
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    border: `1px solid ${isCorrect ? '#bbf7d0' : '#fecaca'}`,
                    backgroundColor: isCorrect ? '#f0fdf4' : '#fef2f2'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      {isCorrect ? (
                        <CheckCircle2 size={22} color="#16a34a" style={{ flexShrink: 0, marginTop: '2px' }} />
                      ) : (
                        <XCircle size={22} color="#dc2626" style={{ flexShrink: 0, marginTop: '2px' }} />
                      )}
                      <div>
                        <div style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: isCorrect ? '#15803d' : '#991b1b' }}>
                          Question {idx + 1} • {isCorrect ? 'Correct' : 'Incorrect'}
                        </div>
                        <h4 style={{ fontSize: '1rem', fontWeight: 700, marginTop: '0.2rem', color: '#0f172a' }}>
                          {q.question}
                        </h4>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginLeft: '2rem', marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.85rem' }}>
                        <strong>Your Answer:</strong> {userChoice !== undefined ? q.options[userChoice] : 'Not Answered'}
                      </div>
                      {!isCorrect && (
                        <div style={{ fontSize: '0.85rem', color: '#16a34a', fontWeight: 600 }}>
                          <strong>Correct Answer:</strong> {q.options[q.correctAnswer]}
                        </div>
                      )}
                    </div>

                    {/* Step-by-Step Academic Explanation */}
                    <div style={{
                      marginLeft: '2rem',
                      padding: '0.85rem 1rem',
                      backgroundColor: '#ffffff',
                      borderRadius: '8px',
                      borderLeft: '4px solid #f59e0b',
                      fontSize: '0.88rem',
                      lineHeight: 1.5,
                      color: '#334155'
                    }}>
                      <div style={{ fontWeight: 700, color: '#b45309', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Lightbulb size={14} /> Explanation:
                      </div>
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
