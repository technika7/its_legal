import React, { useState, useMemo, useEffect } from 'react';
import { CASES_DATABASE, type LegalCase } from './data/cases';
import { SidebarFilters } from './components/SidebarFilters';
import { CaseSearch } from './components/CaseSearch';
import { CitatorGraph } from './components/CitatorGraph';
import { CaseViewer } from './components/CaseViewer';
import { CaseAnalytics } from './components/CaseAnalytics';
import { Scale, FileText, GitCommit, TrendingUp, Info } from 'lucide-react';

export const App: React.FC = () => {
  // --- 1. Global State Configuration ---
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>([]);
  const [selectedCourts, setSelectedCourts] = useState<string[]>([]);
  const [selectedTreatments, setSelectedTreatments] = useState<string[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  
  // Dynamic Year Extents
  const yearExtents = useMemo(() => {
    const years = CASES_DATABASE.map(c => c.year);
    return {
      min: Math.min(...years),
      max: Math.max(...years)
    };
  }, []);
  
  const [yearRange, setYearRange] = useState<[number, number]>([yearExtents.min, yearExtents.max]);
  const [activeCaseId, setActiveCaseId] = useState<string>(CASES_DATABASE[0].id);
  const [activeTab, setActiveTab] = useState<'viewer' | 'citator' | 'analytics'>('viewer');
  
  // Persistent Annotations
  const [annotations, setAnnotations] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('itslegal-annotations');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('itslegal-annotations', JSON.stringify(annotations));
  }, [annotations]);

  // --- 2. Programmatic Facet Extractor ---
  const availableFacets = useMemo(() => {
    const jurisdictionsMap: Record<string, number> = {};
    const courtsMap: Record<string, number> = {};
    const treatmentsMap: Record<string, number> = {};
    const topicsMap: Record<string, number> = {};

    CASES_DATABASE.forEach(c => {
      // Jurisdictions
      jurisdictionsMap[c.jurisdiction] = (jurisdictionsMap[c.jurisdiction] || 0) + 1;
      // Courts
      courtsMap[c.court] = (courtsMap[c.court] || 0) + 1;
      // Topics/Catchwords
      c.catchwords.forEach(topic => {
        topicsMap[topic] = (topicsMap[topic] || 0) + 1;
      });
      // Treatments (subsequent citations)
      c.subsequentCitations.forEach(sub => {
        treatmentsMap[sub.treatment] = (treatmentsMap[sub.treatment] || 0) + 1;
      });
    });

    const formatMap = (map: Record<string, number>) => 
      Object.keys(map).map(name => ({ name, count: map[name] })).sort((a,b) => b.count - a.count);

    return {
      jurisdictions: formatMap(jurisdictionsMap),
      courts: formatMap(courtsMap),
      treatments: formatMap(treatmentsMap),
      topics: formatMap(topicsMap),
      years: yearExtents
    };
  }, [yearExtents]);

  // Reset Filters Handler
  const resetAllFilters = () => {
    setSelectedJurisdictions([]);
    setSelectedCourts([]);
    setSelectedTreatments([]);
    setSelectedTopics([]);
    setYearRange([yearExtents.min, yearExtents.max]);
    setSearchQuery('');
  };

  // --- 3. High-Performance Filter & Sort Engine ---
  const filteredAndSortedCases = useMemo(() => {
    let result = [...CASES_DATABASE];

    // 1. Text Search Filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(c => 
        c.title.toLowerCase().includes(q) ||
        c.citation.toLowerCase().includes(q) ||
        c.court.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.catchwords.some(tc => tc.toLowerCase().includes(q)) ||
        c.judges.some(j => j.toLowerCase().includes(q)) ||
        c.paragraphs.some(p => p.toLowerCase().includes(q))
      );
    }

    // 2. Jurisdiction Facet Filter
    if (selectedJurisdictions.length > 0) {
      result = result.filter(c => selectedJurisdictions.includes(c.jurisdiction));
    }

    // 3. Court Facet Filter
    if (selectedCourts.length > 0) {
      result = result.filter(c => selectedCourts.includes(c.court));
    }

    // 4. Citation Treatment Facet Filter
    if (selectedTreatments.length > 0) {
      result = result.filter(c => 
        c.subsequentCitations.some(sub => selectedTreatments.includes(sub.treatment))
      );
    }

    // 5. Catchword/Topic Facet Filter
    if (selectedTopics.length > 0) {
      result = result.filter(c => 
        c.catchwords.some(topic => selectedTopics.includes(topic))
      );
    }

    // 6. Year Range Filter
    result = result.filter(c => c.year >= yearRange[0] && c.year <= yearRange[1]);

    // 7. Sort Algorithm
    if (sortBy === 'citations') {
      // Sort by citations authority (volume of citing cases)
      result.sort((a, b) => b.subsequentCitations.length - a.subsequentCitations.length);
    } else if (sortBy === 'newest') {
      result.sort((a, b) => b.year - a.year);
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => a.year - b.year);
    } else {
      // Relevance density sorting (default)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const getScore = (c: LegalCase) => {
          let score = 0;
          if (c.title.toLowerCase().includes(q)) score += 100;
          if (c.citation.toLowerCase().includes(q)) score += 80;
          c.catchwords.forEach(topic => {
            if (topic.toLowerCase().includes(q)) score += 20;
          });
          c.paragraphs.forEach(p => {
            const matches = p.toLowerCase().split(q).length - 1;
            score += matches * 5;
          });
          return score;
        };
        result.sort((a, b) => getScore(b) - getScore(a));
      } else {
        // Fallback default sort
        result.sort((a, b) => b.year - a.year);
      }
    }

    return result;
  }, [searchQuery, selectedJurisdictions, selectedCourts, selectedTreatments, selectedTopics, yearRange, sortBy]);

  // Selected Case Object
  const activeCase = useMemo(() => {
    return CASES_DATABASE.find(c => c.id === activeCaseId) || CASES_DATABASE[0];
  }, [activeCaseId]);

  // Annotations Handlers
  const handleAddAnnotation = (paragraphIndex: number, text: string) => {
    const key = `${activeCase.id}-${paragraphIndex}`;
    setAnnotations(prev => ({
      ...prev,
      [key]: text
    }));
  };

  const handleDeleteAnnotation = (paragraphIndex: number) => {
    const key = `${activeCase.id}-${paragraphIndex}`;
    setAnnotations(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  return (
    <div className="app-container">
      
      {/* COLUMN A: Dynamic Facet Sidebar */}
      <SidebarFilters
        selectedJurisdictions={selectedJurisdictions}
        setSelectedJurisdictions={setSelectedJurisdictions}
        selectedCourts={selectedCourts}
        setSelectedCourts={setSelectedCourts}
        selectedTreatments={selectedTreatments}
        setSelectedTreatments={setSelectedTreatments}
        selectedTopics={selectedTopics}
        setSelectedTopics={setSelectedTopics}
        yearRange={yearRange}
        setYearRange={setYearRange}
        availableFacets={availableFacets}
        resetAllFilters={resetAllFilters}
      />

      {/* COLUMN B: Search Portal & Interactive Workspaces */}
      <div className="main-content">
        
        {/* Workspace Brand Header */}
        <header 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            padding: '16px 32px',
            borderBottom: '1px solid var(--border-subtle)',
            backgroundColor: 'var(--bg-sidebar)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '8px', 
              background: 'linear-gradient(135deg, #b91c1c 0%, var(--accent-sky) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(158, 27, 27, 0.2)'
            }}>
              <Scale size={16} style={{ color: 'var(--sidebar-text-primary)' }} />
            </div>
            <h1 style={{ fontSize: '18px', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', color: 'var(--sidebar-text-primary)' }}>
              Its<span style={{ color: 'var(--accent-sky)' }}>Legal</span>
            </h1>
          </div>

          <div style={{ display: 'flex', gap: '16px', fontSize: '12px', color: 'var(--sidebar-text-secondary)' }}>
            <span>Database: <strong style={{ color: 'var(--sidebar-text-primary)' }}>Common Law Index</strong></span>
            <span>•</span>
            <span>Precedent Mappings: <strong style={{ color: 'var(--sidebar-text-primary)' }}>100%</strong></span>
          </div>
        </header>

        {/* Scrollable Main Area */}
        <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', padding: '32px', gap: '24px' }}>
          
          {/* Top Search Portal */}
          <CaseSearch
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            sortBy={sortBy}
            setSortBy={setSortBy}
            resultCount={filteredAndSortedCases.length}
            totalCount={CASES_DATABASE.length}
          />

          {/* Double Column Grid: Results list & Selected Case Workspace */}
          <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '24px' }}>
            
            {/* Left Result Cards List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px' }}>
              {filteredAndSortedCases.length === 0 ? (
                <div 
                  className="glass-panel" 
                  style={{ 
                    padding: '24px', 
                    textAlign: 'center', 
                    color: 'var(--text-muted)', 
                    fontSize: '13px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                >
                  <Info size={20} />
                  <span>No results match your active filters. Try clearing some facets or typing a different search query.</span>
                </div>
              ) : (
                filteredAndSortedCases.map(item => {
                  const isActive = item.id === activeCaseId;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setActiveCaseId(item.id)}
                      className="glass-panel"
                      style={{
                        padding: '16px',
                        cursor: 'pointer',
                        borderColor: isActive ? 'var(--accent-sky)' : 'var(--border-subtle)',
                        backgroundColor: isActive ? 'var(--accent-sky-glow)' : 'var(--bg-panel)',
                        boxShadow: isActive ? '0 4px 12px rgba(158, 27, 27, 0.12)' : 'var(--shadow-premium)'
                      }}
                      onMouseOver={(e) => {
                        if (!isActive) e.currentTarget.style.borderColor = 'rgba(184, 134, 11, 0.45)';
                      }}
                      onMouseOut={(e) => {
                        if (!isActive) e.currentTarget.style.borderColor = 'var(--border-subtle)';
                      }}
                    >
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', justifyItems: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '10px', color: 'var(--accent-sky)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.03em', flex: 1 }}>
                            {item.court}
                          </span>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                            {item.year}
                          </span>
                        </div>
                        <h4 style={{ fontSize: '13.5px', fontWeight: 700, lineHeight: '1.3', color: isActive ? 'var(--accent-sky)' : 'var(--text-primary)' }}>
                          {item.title}
                        </h4>
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                          {item.citation}
                        </span>
                        
                        {/* Tiny keywords tags */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginTop: '2px' }}>
                          {item.catchwords.slice(0, 2).map(w => (
                            <span key={w} style={{ fontSize: '8px', color: 'var(--text-muted)', border: '1px solid var(--border-subtle)', borderRadius: '2px', padding: '1px 4px' }}>
                              {w}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Right Active Case Workspace Panel */}
            <div style={{ display: 'grid', gridTemplateRows: 'auto 1fr', gap: '16px' }}>
              
              {/* Workspace Navigation Tabs */}
              <div 
                className="glass-panel" 
                style={{ 
                  display: 'flex', 
                  padding: '6px', 
                  backgroundColor: '#f1f5f9', 
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '8px' 
                }}
              >
                <button
                  onClick={() => setActiveTab('viewer')}
                  style={{
                    flex: 1,
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: activeTab === 'viewer' ? 'var(--accent-sky)' : 'transparent',
                    color: activeTab === 'viewer' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <FileText size={14} /> Judgment Reader
                </button>
                
                <button
                  onClick={() => setActiveTab('citator')}
                  style={{
                    flex: 1,
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: activeTab === 'citator' ? 'var(--accent-sky)' : 'transparent',
                    color: activeTab === 'citator' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <GitCommit size={14} /> Precedent Citator Graph
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  style={{
                    flex: 1,
                    padding: '8px 16px',
                    borderRadius: '6px',
                    border: 'none',
                    backgroundColor: activeTab === 'analytics' ? 'var(--accent-sky)' : 'transparent',
                    color: activeTab === 'analytics' ? 'var(--text-inverse)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    transition: 'var(--transition-smooth)'
                  }}
                >
                  <TrendingUp size={14} /> Stability Analytics
                </button>
              </div>

              {/* Active Tab Viewport Area */}
              <div style={{ width: '100%' }}>
                {activeTab === 'viewer' && (
                  <CaseViewer
                    activeCase={activeCase}
                    allCases={CASES_DATABASE}
                    onSelectCase={(id) => {
                      setActiveCaseId(id);
                      setActiveTab('viewer'); // Stay on viewer
                    }}
                    annotations={annotations}
                    onAddAnnotation={handleAddAnnotation}
                    onDeleteAnnotation={handleDeleteAnnotation}
                  />
                )}

                {activeTab === 'citator' && (
                  <CitatorGraph
                    activeCase={activeCase}
                    allCases={CASES_DATABASE}
                    onSelectCase={(id) => {
                      setActiveCaseId(id);
                      // Move to viewer when selecting from graph!
                      setActiveTab('viewer');
                    }}
                  />
                )}

                {activeTab === 'analytics' && (
                  <CaseAnalytics
                    activeCase={activeCase}
                  />
                )}
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
export default App;
