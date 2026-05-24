import React, { useState } from 'react';
import { type LegalCase } from '../data/cases';
import { Gavel, MessageSquare, Save, Trash, X } from 'lucide-react';

interface CaseViewerProps {
  activeCase: LegalCase;
  allCases: LegalCase[];
  onSelectCase: (caseId: string) => void;
  annotations: Record<string, string>; // Key: "caseId-paragraphIndex"
  onAddAnnotation: (paragraphIndex: number, text: string) => void;
  onDeleteAnnotation: (paragraphIndex: number) => void;
}

export const CaseViewer: React.FC<CaseViewerProps> = ({
  activeCase,
  allCases,
  onSelectCase,
  annotations,
  onAddAnnotation,
  onDeleteAnnotation
}) => {
  const [editingParagraphIdx, setEditingParagraphIdx] = useState<number | null>(null);
  const [noteText, setNoteText] = useState('');

  // Helper to parse and inject clickable inline deep links for known citations
  const renderParagraphWithLinks = (text: string) => {
    let renderedElements: React.ReactNode[] = [];
    let lastIndex = 0;

    // Build a regex of all citations in our database
    const citationMap = allCases.map(c => ({
      citation: c.citation,
      title: c.title,
      id: c.id
    }));

    // Find if any of these citations are mentioned in the paragraph
    // Example: "Mabo v Queensland (No 2) [1992] HCA 23" or just "[1992] HCA 23"
    citationMap.forEach(item => {
      const citIndex = text.indexOf(item.citation);
      if (citIndex !== -1 && (lastIndex === 0 || lastIndex <= citIndex)) {
        // Add preceding text
        if (citIndex > lastIndex) {
          renderedElements.push(<span key={lastIndex}>{text.substring(lastIndex, citIndex)}</span>);
        }
        
        // Add clickable deep-link button
        renderedElements.push(
          <button
            key={item.citation}
            onClick={() => onSelectCase(item.id)}
            style={{
              background: 'rgba(158, 27, 27, 0.06)',
              border: '1px solid rgba(158, 27, 27, 0.25)',
              borderRadius: '4px',
              padding: '1px 6px',
              color: 'var(--accent-sky)',
              cursor: 'pointer',
              fontSize: '13px',
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              margin: '0 2px',
              transition: 'var(--transition-smooth)'
            }}
            title={`Deep-link to ${item.title}`}
            onMouseOver={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(158, 27, 27, 0.12)';
            }}
            onMouseOut={(e) => {
              (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(158, 27, 27, 0.06)';
            }}
          >
            ⚖️ {item.citation}
          </button>
        );
        lastIndex = citIndex + item.citation.length;
      }
    });

    if (lastIndex < text.length) {
      renderedElements.push(<span key={lastIndex}>{text.substring(lastIndex)}</span>);
    }

    return renderedElements.length > 0 ? renderedElements : text;
  };

  const handleStartEdit = (idx: number) => {
    const key = `${activeCase.id}-${idx}`;
    setNoteText(annotations[key] || '');
    setEditingParagraphIdx(idx);
  };

  const handleSaveNote = (idx: number) => {
    if (noteText.trim()) {
      onAddAnnotation(idx, noteText.trim());
    } else {
      onDeleteAnnotation(idx);
    }
    setEditingParagraphIdx(null);
    setNoteText('');
  };

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '32px', 
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        backgroundColor: 'var(--bg-panel)'
      }}
    >
      {/* 1. Header Metadata Section */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Court / Jurisdiction */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-sky)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
            {activeCase.court} • {activeCase.jurisdiction}
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: 600 }}>
            DECIDED ON: {activeCase.date}
          </span>
        </div>

        {/* Title */}
        <h1 style={{ fontSize: '28px', fontWeight: 800, lineHeight: '1.2', color: 'var(--text-primary)' }}>
          {activeCase.title}
        </h1>

        {/* Citation & Judges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--text-primary)' }}>
            Citation: {activeCase.citation}
          </span>
          <span>•</span>
          <span>
            <strong>Bench:</strong> {activeCase.judges.join(', ')}
          </span>
        </div>

        {/* Catchwords / Topics */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '4px' }}>
          {activeCase.catchwords.map(topic => (
            <span
              key={topic}
              style={{
                fontSize: '10px',
                fontWeight: 600,
                color: 'var(--text-secondary)',
                backgroundColor: 'var(--bg-app)',
                border: '1px solid var(--border-subtle)',
                padding: '3px 8px',
                borderRadius: '4px',
                textTransform: 'uppercase',
                letterSpacing: '0.03em'
              }}
            >
              {topic}
            </span>
          ))}
        </div>

      </div>

      <hr style={{ border: 'none', borderBottom: '1px solid var(--border-subtle)' }} />

      {/* 2. Structured Headnote / Summary Summary Block */}
      <div 
        className="glass-panel" 
        style={{ 
          padding: '20px', 
          backgroundColor: 'rgba(158, 27, 27, 0.03)', 
          borderLeft: '4px solid var(--accent-sky)',
          borderRadius: '4px 8px 8px 4px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700, color: 'var(--accent-sky)' }}>
          <Gavel size={16} />
          <span>Case Headnote & Ratio Decidendi</span>
        </div>
        <p style={{ 
          fontSize: '13.5px', 
          lineHeight: '1.6', 
          color: 'var(--text-primary)', 
          fontFamily: 'var(--font-serif)',
          fontStyle: 'italic'
        }}>
          "{activeCase.summary}"
        </p>
      </div>

      {/* 3. Full Judgment Text with interactive Paragraph Annotations */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <h3 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Official Judgment
        </h3>

        <div className="judgment-text" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {activeCase.paragraphs.map((paraText, idx) => {
            const annotationKey = `${activeCase.id}-${idx}`;
            const hasAnnotation = !!annotations[annotationKey];
            const isEditing = editingParagraphIdx === idx;

            return (
              <div 
                key={idx} 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr auto', 
                  gap: '24px',
                  alignItems: 'start',
                  position: 'relative'
                }}
              >
                {/* Paragraph Content block */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <p style={{ 
                    fontSize: '15px', 
                    lineHeight: '1.75', 
                    fontFamily: 'var(--font-serif)', 
                    color: 'var(--text-primary)',
                    textAlign: 'justify'
                  }}>
                    {renderParagraphWithLinks(paraText)}
                  </p>

                  {/* Inline active editing note block */}
                  {isEditing && (
                    <div className="glass-panel" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '10px', backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-subtle)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-sky)' }}>
                          Annotating Paragraph [{idx + 1}]
                        </span>
                        <button 
                          onClick={() => setEditingParagraphIdx(null)}
                          style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                        >
                          <X size={14} />
                        </button>
                      </div>
                      <textarea
                        value={noteText}
                        onChange={(e) => setNoteText(e.target.value)}
                        placeholder="Type your legal analysis, key takeaway, or case citations here..."
                        style={{
                          width: '100%',
                          minHeight: '80px',
                          backgroundColor: 'var(--bg-app)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: '6px',
                          padding: '10px',
                          color: 'var(--text-primary)',
                          fontFamily: 'var(--font-sans)',
                          fontSize: '12px',
                          outline: 'none',
                          resize: 'vertical'
                        }}
                      />
                      <div style={{ display: 'flex', gap: '8px', alignSelf: 'flex-end' }}>
                        <button
                          onClick={() => handleSaveNote(idx)}
                          style={{
                            backgroundColor: 'var(--accent-sky)',
                            color: 'var(--text-inverse)',
                            border: 'none',
                            borderRadius: '4px',
                            padding: '6px 12px',
                            fontSize: '11px',
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px'
                          }}
                        >
                          <Save size={12} /> Save Annotation
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Render persistent Note Bubble if exists */}
                  {hasAnnotation && !isEditing && (
                    <div 
                      className="glass-panel"
                      style={{
                        marginTop: '10px',
                        padding: '14px 16px',
                        fontSize: '12.5px',
                        lineHeight: '1.55',
                        backgroundColor: 'rgba(212, 175, 55, 0.05)',
                        borderLeft: '4px solid var(--accent-sky)',
                        borderRadius: '0 8px 8px 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '8px',
                        boxShadow: 'var(--shadow-premium)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '10px', fontWeight: 800, color: 'var(--accent-sky)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                          Research Note
                        </span>
                        <div style={{ display: 'flex', gap: '10px' }}>
                          <button
                            onClick={() => handleStartEdit(idx)}
                            style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '10px', fontWeight: 600 }}
                          >
                            Edit Note
                          </button>
                          <button
                            onClick={() => onDeleteAnnotation(idx)}
                            style={{ background: 'none', border: 'none', color: 'var(--color-overruled)', cursor: 'pointer', fontSize: '10px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px' }}
                            title="Delete note"
                          >
                            <Trash size={10} /> Delete
                          </button>
                        </div>
                      </div>
                      <p style={{ color: 'var(--text-primary)', fontStyle: 'italic', margin: 0, fontFamily: 'var(--font-serif)' }}>
                        "{annotations[annotationKey]}"
                      </p>
                    </div>
                  )}
                </div>

                {/* Side Actions & Annotation Displays */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '6px', minWidth: '40px' }}>
                  {/* Annotation Button */}
                  {!isEditing && (
                    <button
                      onClick={() => handleStartEdit(idx)}
                      style={{
                        background: 'none',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '6px',
                        width: '32px',
                        height: '32px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: hasAnnotation ? 'var(--accent-sky)' : 'var(--text-muted)',
                        cursor: 'pointer',
                        transition: 'var(--transition-smooth)',
                        backgroundColor: hasAnnotation ? 'rgba(184, 134, 11, 0.08)' : 'transparent'
                      }}
                      title={hasAnnotation ? "Edit Annotation" : "Add Research Note"}
                      onMouseOver={(e) => {
                        e.currentTarget.style.borderColor = 'var(--accent-sky)';
                        e.currentTarget.style.color = 'var(--accent-sky)';
                      }}
                      onMouseOut={(e) => {
                        if (!hasAnnotation) {
                          e.currentTarget.style.borderColor = 'var(--border-subtle)';
                          e.currentTarget.style.color = 'var(--text-muted)';
                        }
                      }}
                    >
                      <MessageSquare size={14} />
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
