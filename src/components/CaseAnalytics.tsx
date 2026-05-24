import React, { useMemo } from 'react';
import { type LegalCase } from '../data/cases';
import { TrendingUp, Award, BarChart3, Clock } from 'lucide-react';

interface CaseAnalyticsProps {
  activeCase: LegalCase;
}

export const CaseAnalytics: React.FC<CaseAnalyticsProps> = ({ activeCase }) => {
  
  const stats = useMemo(() => {
    const citations = activeCase.subsequentCitations || [];
    const total = citations.length;
    
    if (total === 0) return { followedPct: 0, distinguishedPct: 0, overruledPct: 0, neutralPct: 0, total, followed: 0, distinguished: 0, overruled: 0, neutral: 0 };

    const followed = citations.filter(c => c.treatment === 'followed').length;
    const distinguished = citations.filter(c => c.treatment === 'distinguished').length;
    const overruled = citations.filter(c => c.treatment === 'overruled').length;
    const neutral = citations.filter(c => c.treatment === 'neutral').length;

    return {
      followedPct: Math.round((followed / total) * 100),
      distinguishedPct: Math.round((distinguished / total) * 100),
      overruledPct: Math.round((overruled / total) * 100),
      neutralPct: Math.round((neutral / total) * 100),
      total,
      followed,
      distinguished,
      overruled,
      neutral
    };
  }, [activeCase]);

  // Compute citation timeline nodes
  const timelineNodes = useMemo(() => {
    const citations = activeCase.subsequentCitations || [];
    const decYear = activeCase.year;
    const maxYear = citations.length > 0 ? Math.max(...citations.map(c => c.year)) : decYear + 10;
    
    const span = maxYear - decYear;

    return citations.map(c => {
      // Calculate horizontal percentage coordinate
      const pct = span > 0 ? ((c.year - decYear) / span) * 85 + 5 : 50;
      return {
        ...c,
        xPct: pct
      };
    }).sort((a, b) => a.year - b.year);
  }, [activeCase]);

  const getTreatmentColor = (treatment: string) => {
    switch (treatment) {
      case 'followed': return 'var(--color-followed)';
      case 'distinguished': return 'var(--color-distinguished)';
      case 'overruled': return 'var(--color-overruled)';
      default: return 'var(--color-neutral)';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Header */}
      <div>
        <h3 style={{ fontSize: '15px', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrendingUp size={18} style={{ color: 'var(--accent-sky)' }} />
          Precedent Authority Analytics
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px' }}>
          Quantitative analysis of subsequent judicial citations and constitutional weight.
        </p>
      </div>

      <hr style={{ border: 'none', borderBottom: '1px solid var(--border-subtle)' }} />

      {/* Grid: Treatment Ratio & Authority Index */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '24px' }}>
        
        {/* Section A: Subsequent Judicial Treatment Breakdown */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
            <BarChart3 size={14} />
            <span>JUDICIAL TREATMENT RATIO</span>
          </div>

          {/* Multi-segment treatment bar */}
          <div style={{ display: 'flex', height: '24px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--border-subtle)' }}>
            {stats.total === 0 ? (
              <div style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: 'var(--text-muted)' }}>
                No subsequent citations indexed
              </div>
            ) : (
              <>
                {stats.followedPct > 0 && <div style={{ width: `${stats.followedPct}%`, backgroundColor: 'var(--color-followed)', transition: 'var(--transition-smooth)' }} title={`Followed: ${stats.followedPct}%`} />}
                {stats.distinguishedPct > 0 && <div style={{ width: `${stats.distinguishedPct}%`, backgroundColor: 'var(--color-distinguished)', transition: 'var(--transition-smooth)' }} title={`Distinguished: ${stats.distinguishedPct}%`} />}
                {stats.overruledPct > 0 && <div style={{ width: `${stats.overruledPct}%`, backgroundColor: 'var(--color-overruled)', transition: 'var(--transition-smooth)' }} title={`Overruled: ${stats.overruledPct}%`} />}
                {stats.neutralPct > 0 && <div style={{ width: `${stats.neutralPct}%`, backgroundColor: 'var(--color-neutral)', transition: 'var(--transition-smooth)' }} title={`Neutral: ${stats.neutralPct}%`} />}
              </>
            )}
          </div>

          {/* Legend Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '11.5px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', width: '100%' }}>
              <span style={{ color: 'var(--color-followed)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--color-followed)' }}></span>
                Followed
              </span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{stats.followedPct}%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', width: '100%' }}>
              <span style={{ color: 'var(--color-distinguished)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--color-distinguished)' }}></span>
                Distinguished
              </span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{stats.distinguishedPct}%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', width: '100%' }}>
              <span style={{ color: 'var(--color-overruled)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--color-overruled)' }}></span>
                Overruled
              </span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{stats.overruledPct}%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyItems: 'space-between', width: '100%' }}>
              <span style={{ color: 'var(--color-neutral)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', flex: 1 }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '2px', background: 'var(--color-neutral)' }}></span>
                Neutral
              </span>
              <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{stats.neutralPct}%</span>
            </div>
          </div>
        </div>

        {/* Section B: Precedent Health Index Card */}
        {(() => {
          const isCritical = stats.overruled > 0;
          const isCaution = stats.distinguished > stats.followed;
          
          const cardBg = isCritical ? 'var(--color-overruled-bg)' : isCaution ? 'var(--color-distinguished-bg)' : 'var(--color-followed-bg)';
          const cardBorder = isCritical ? 'var(--color-overruled-border)' : isCaution ? 'var(--color-distinguished-border)' : 'var(--color-followed-border)';
          const badgeColor = isCritical ? 'var(--color-overruled)' : isCaution ? 'var(--color-distinguished)' : 'var(--color-followed)';
          const statusText = isCritical ? 'CRITICAL' : isCaution ? 'CAUTION' : 'STABLE';
          const subText = isCritical ? 'Overruled in parts' : isCaution ? 'Highly distinguished' : 'Authoritative law';

          return (
            <div className="glass-panel" style={{ 
              padding: '16px', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '8px', 
              backgroundColor: cardBg, 
              borderColor: cardBorder,
              boxShadow: 'var(--shadow-premium)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: 700, color: 'var(--text-muted)' }}>
                <Award size={13} style={{ color: badgeColor }} />
                <span>PRECEDENT STABILITY INDEX</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', marginTop: '4px' }}>
                <span style={{ fontSize: '24px', fontWeight: 800, color: badgeColor }}>{statusText}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>{subText}</span>
              </div>

              <p style={{ fontSize: '11px', lineHeight: '1.4', color: 'var(--text-secondary)', marginTop: '4px' }}>
                {isCritical 
                  ? 'This landmark decision has been subsequently-criticized or overruled in parts. Care must be taken when citing its core principles in pleadings.' 
                  : 'This decision enjoys strong judicial continuity. It remains binding precedent across relevant state and federal jurisdictions.'}
              </p>
            </div>
          );
        })()}

      </div>

      {/* Section C: Authority Timeline Evolution */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: 700, color: 'var(--text-muted)' }}>
          <Clock size={14} />
          <span>PRECEDENT TIMELINE HISTORY (POINT-IN-TIME TREATMENT)</span>
        </div>

        {/* Timeline SVG */}
        <div style={{ 
          position: 'relative', 
          backgroundColor: 'var(--bg-app)', 
          border: '1px solid var(--border-subtle)', 
          borderRadius: '8px', 
          padding: '24px 16px',
          overflow: 'hidden'
        }}>
          {timelineNodes.length === 0 ? (
            <div style={{ textAlign: 'center', fontSize: '11.5px', color: 'var(--text-muted)', padding: '10px' }}>
              No subsequent history entries found for timeline mapping.
            </div>
          ) : (
            <div style={{ position: 'relative', height: '60px', width: '100%' }}>
              
              {/* Horizontal Timeline Bar */}
              <div style={{ 
                position: 'absolute', 
                top: '20px', 
                left: '2%', 
                right: '2%', 
                height: '4px', 
                background: 'linear-gradient(90deg, var(--accent-sky) 0%, rgba(184, 134, 11, 0.15) 100%)',
                borderRadius: '2px'
              }} />

              {/* Decision Base Node (Initial Judgment) */}
              <div style={{ position: 'absolute', left: '2%', top: '10px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ 
                  width: '24px', 
                  height: '24px', 
                  borderRadius: '50%', 
                  backgroundColor: 'var(--bg-app)', 
                  border: '3px solid var(--accent-sky)', 
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '9px',
                  boxShadow: '0 0 8px var(--accent-sky)'
                }}>
                  🏛️
                </div>
                <span style={{ fontSize: '9px', fontWeight: 800, color: 'var(--text-primary)', marginTop: '6px' }}>
                  {activeCase.year} (Decision)
                </span>
              </div>

              {/* Subsequent Citing Nodes */}
              {timelineNodes.map((node, i) => (
                <div 
                  key={i} 
                  style={{ 
                    position: 'absolute', 
                    left: `${node.xPct}%`, 
                    top: '12px', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    alignItems: 'center',
                    cursor: 'default'
                  }}
                  title={`${node.title} (${node.year}) - Treatment: ${node.treatment}`}
                >
                  {/* Point node */}
                  <div style={{ 
                    width: '20px', 
                    height: '20px', 
                    borderRadius: '50%', 
                    backgroundColor: 'var(--bg-app)', 
                    border: `3px solid ${getTreatmentColor(node.treatment)}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '8px'
                  }}>
                    ⚖️
                  </div>
                  {/* Year text */}
                  <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '8px' }}>
                    {node.year}
                  </span>
                  {/* Miniature treatment label */}
                  <span style={{ 
                    fontSize: '7px', 
                    fontWeight: 800, 
                    color: getTreatmentColor(node.treatment), 
                    textTransform: 'uppercase',
                    marginTop: '2px',
                    letterSpacing: '0.05em'
                  }}>
                    {node.treatment}
                  </span>
                </div>
              ))}

            </div>
          )}
        </div>
      </div>

    </div>
  );
};
