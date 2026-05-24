import React from 'react';
import { Search, ArrowUpDown, Scale, FileText } from 'lucide-react';

interface CaseSearchProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  resultCount: number;
  totalCount: number;
}

export const CaseSearch: React.FC<CaseSearchProps> = ({
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  resultCount,
  totalCount
}) => {
  return (
    <div className="glass-panel" style={{ padding: '20px', marginBottom: '20px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Title / Description */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Scale size={24} style={{ color: 'var(--accent-sky)' }} />
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, margin: 0 }}>JADE Judicial Casebase Index</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>
              Search across authoritative common law decisions, rulings, and citation linkages.
            </p>
          </div>
        </div>

        {/* Input Bar */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '14px', 
              color: searchQuery ? 'var(--accent-sky)' : 'var(--text-muted)',
              transition: 'var(--transition-smooth)'
            }} 
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by keywords, citations (e.g. [1992]), judges, or catchwords..."
            style={{
              width: '100%',
              padding: '12px 16px 12px 42px',
              backgroundColor: 'var(--bg-app)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              outline: 'none',
              transition: 'var(--transition-smooth)'
            }}
            className="accent-glow"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              style={{
                position: 'absolute',
                right: '12px',
                background: 'none',
                border: 'none',
                color: 'var(--text-muted)',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 500
              }}
              hover-target="true"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filters and Sorting Controls */}
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          flexWrap: 'wrap', 
          gap: '12px',
          paddingTop: '4px'
        }}>
          
          {/* Result Stats */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <FileText size={14} style={{ color: 'var(--accent-sky)' }} />
            <span>
              Found <strong style={{ color: 'var(--text-primary)' }}>{resultCount}</strong> of {totalCount} judgments
            </span>
          </div>

          {/* Sort Selection */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ArrowUpDown size={14} style={{ color: 'var(--text-muted)' }} />
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                backgroundColor: 'var(--bg-panel)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '6px',
                padding: '6px 10px',
                fontSize: '12px',
                outline: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-sans)',
                fontWeight: 500
              }}
            >
              <option value="relevance">Relevance Density</option>
              <option value="citations">Citation Authority (Volume)</option>
              <option value="newest">Chronological (Newest First)</option>
              <option value="oldest">Chronological (Oldest First)</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
};
