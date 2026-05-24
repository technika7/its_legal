import React from 'react';
import { Filter, Calendar, Award, BookOpen, MapPin, RefreshCw } from 'lucide-react';

interface SidebarFiltersProps {
  selectedJurisdictions: string[];
  setSelectedJurisdictions: React.Dispatch<React.SetStateAction<string[]>>;
  selectedCourts: string[];
  setSelectedCourts: React.Dispatch<React.SetStateAction<string[]>>;
  selectedTreatments: string[];
  setSelectedTreatments: React.Dispatch<React.SetStateAction<string[]>>;
  selectedTopics: string[];
  setSelectedTopics: React.Dispatch<React.SetStateAction<string[]>>;
  yearRange: [number, number];
  setYearRange: (range: [number, number]) => void;
  availableFacets: {
    jurisdictions: { name: string; count: number }[];
    courts: { name: string; count: number }[];
    treatments: { name: string; count: number }[];
    topics: { name: string; count: number }[];
    years: { min: number; max: number };
  };
  resetAllFilters: () => void;
}

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  selectedJurisdictions,
  setSelectedJurisdictions,
  selectedCourts,
  setSelectedCourts,
  selectedTreatments,
  setSelectedTreatments,
  selectedTopics,
  setSelectedTopics,
  yearRange,
  setYearRange,
  availableFacets,
  resetAllFilters
}) => {
  
  const toggleFacet = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter(x => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const hasActiveFilters = 
    selectedJurisdictions.length > 0 || 
    selectedCourts.length > 0 || 
    selectedTreatments.length > 0 || 
    selectedTopics.length > 0 ||
    yearRange[0] !== availableFacets.years.min ||
    yearRange[1] !== availableFacets.years.max;

  return (
    <div 
      className="glass-panel" 
      style={{ 
        padding: '24px', 
        minHeight: '100vh', 
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        borderRadius: '0px',
        borderRight: '1px solid var(--border-subtle)',
        borderLeft: 'none',
        borderTop: 'none',
        borderBottom: 'none',
        backgroundColor: 'var(--bg-sidebar)',
        color: 'var(--sidebar-text-secondary)'
      }}
    >
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Filter size={18} style={{ color: 'var(--accent-sky)' }} />
          <h2 style={{ fontSize: '16px', fontWeight: 700, margin: 0, color: 'var(--sidebar-text-primary)' }}>Search Mappings</h2>
        </div>
        {hasActiveFilters && (
          <button
            onClick={resetAllFilters}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-sky)',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <RefreshCw size={10} /> Reset
          </button>
        )}
      </div>
 
      <hr style={{ border: 'none', borderBottom: '1px solid var(--border-subtle)' }} />
 
      {/* 1. Timeline Range Filter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--sidebar-text-primary)' }}>
          <Calendar size={14} style={{ color: 'var(--sidebar-text-muted)' }} />
          <span>Timeline Span</span>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--sidebar-text-secondary)' }}>
          <span>Min: <strong style={{ color: 'var(--accent-sky)' }}>{yearRange[0]}</strong></span>
          <span>Max: <strong style={{ color: 'var(--accent-sky)' }}>{yearRange[1]}</strong></span>
        </div>
        
        {/* Double absolute thumbs on a single line track */}
        <div className="range-slider-container">
          {/* Background Track */}
          <div style={{ 
            position: 'absolute', 
            top: '10px', 
            left: 0, 
            right: 0, 
            height: '4px', 
            background: 'rgba(184, 134, 11, 0.15)', 
            borderRadius: '2px', 
            zIndex: 1 
          }} />
          
          {/* Highlight Selected Range */}
          <div style={{ 
            position: 'absolute', 
            top: '10px', 
            left: `${availableFacets.years.max > availableFacets.years.min ? ((yearRange[0] - availableFacets.years.min) / (availableFacets.years.max - availableFacets.years.min)) * 100 : 0}%`, 
            width: `${availableFacets.years.max > availableFacets.years.min ? ((yearRange[1] - yearRange[0]) / (availableFacets.years.max - availableFacets.years.min)) * 100 : 100}%`, 
            height: '4px', 
            background: 'var(--accent-sky)', 
            boxShadow: '0 0 8px var(--accent-sky)',
            borderRadius: '2px', 
            zIndex: 2 
          }} />
          
          {/* Double Range Slider Inputs */}
          <input
            type="range"
            min={availableFacets.years.min}
            max={availableFacets.years.max}
            value={yearRange[0]}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (val <= yearRange[1]) {
                setYearRange([val, yearRange[1]]);
              }
            }}
            className="dual-range"
          />
          <input
            type="range"
            min={availableFacets.years.min}
            max={availableFacets.years.max}
            value={yearRange[1]}
            onChange={(e) => {
              const val = parseInt(e.target.value);
              if (val >= yearRange[0]) {
                setYearRange([yearRange[0], val]);
              }
            }}
            className="dual-range"
          />
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: 'var(--text-muted)' }}>
          <span>{availableFacets.years.min}</span>
          <span>{availableFacets.years.max}</span>
        </div>
      </div>

      {/* 2. Jurisdiction Filter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--sidebar-text-primary)' }}>
          <MapPin size={14} style={{ color: 'var(--sidebar-text-muted)' }} />
          <span>Jurisdiction</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableFacets.jurisdictions.map(item => (
            <label 
              key={item.name} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                fontSize: '12px', 
                color: selectedJurisdictions.includes(item.name) ? 'var(--sidebar-text-primary)' : 'var(--sidebar-text-secondary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedJurisdictions.includes(item.name)}
                  onChange={() => toggleFacet(selectedJurisdictions, setSelectedJurisdictions, item.name)}
                  style={{ cursor: 'pointer' }}
                />
                <span>{item.name}</span>
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(184, 134, 11, 0.12)', padding: '2px 6px', borderRadius: '4px' }}>
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 3. Court Filter */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--sidebar-text-primary)' }}>
          <Award size={14} style={{ color: 'var(--sidebar-text-muted)' }} />
          <span>Courts</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableFacets.courts.map(item => (
            <label 
              key={item.name} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                fontSize: '12px', 
                color: selectedCourts.includes(item.name) ? 'var(--sidebar-text-primary)' : 'var(--sidebar-text-secondary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <input
                  type="checkbox"
                  checked={selectedCourts.includes(item.name)}
                  onChange={() => toggleFacet(selectedCourts, setSelectedCourts, item.name)}
                  style={{ cursor: 'pointer' }}
                />
                <span title={item.name}>{item.name}</span>
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(184, 134, 11, 0.12)', padding: '2px 6px', borderRadius: '4px', marginLeft: '6px' }}>
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 4. Subsequent Legal Treatment */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--sidebar-text-primary)' }}>
          <RefreshCw size={14} style={{ color: 'var(--sidebar-text-muted)' }} />
          <span>Citator Signatures</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableFacets.treatments.map(item => (
            <label 
              key={item.name} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                fontSize: '12px', 
                color: selectedTreatments.includes(item.name) ? 'var(--sidebar-text-primary)' : 'var(--sidebar-text-secondary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedTreatments.includes(item.name)}
                  onChange={() => toggleFacet(selectedTreatments, setSelectedTreatments, item.name)}
                  style={{ cursor: 'pointer' }}
                />
                <span style={{ 
                  color: 
                    item.name === 'followed' ? 'var(--color-followed)' :
                    item.name === 'distinguished' ? 'var(--color-distinguished)' :
                    item.name === 'overruled' ? 'var(--color-overruled)' : 'var(--color-neutral)',
                  textTransform: 'capitalize',
                  fontWeight: 600
                }}>
                  {item.name}
                </span>
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(184, 134, 11, 0.12)', padding: '2px 6px', borderRadius: '4px' }}>
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 5. Topics / Catchwords */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flexGrow: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 600, color: 'var(--sidebar-text-primary)' }}>
          <BookOpen size={14} style={{ color: 'var(--sidebar-text-muted)' }} />
          <span>Legal Subject Matter</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {availableFacets.topics.map(item => (
            <label 
              key={item.name} 
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                fontSize: '12px', 
                color: selectedTopics.includes(item.name) ? 'var(--sidebar-text-primary)' : 'var(--sidebar-text-secondary)',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input
                  type="checkbox"
                  checked={selectedTopics.includes(item.name)}
                  onChange={() => toggleFacet(selectedTopics, setSelectedTopics, item.name)}
                  style={{ cursor: 'pointer' }}
                />
                <span>{item.name}</span>
              </div>
              <span style={{ fontSize: '10px', color: 'var(--text-muted)', background: 'rgba(184, 134, 11, 0.12)', padding: '2px 6px', borderRadius: '4px' }}>
                {item.count}
              </span>
            </label>
          ))}
        </div>
      </div>

    </div>
  );
};
