import React, { useMemo } from 'react';
import { type LegalCase } from '../data/cases';
import { GitCommit } from 'lucide-react';

interface CitatorGraphProps {
  activeCase: LegalCase;
  allCases: LegalCase[];
  onSelectCase: (caseId: string) => void;
}

export const CitatorGraph: React.FC<CitatorGraphProps> = ({
  activeCase,
  allCases,
  onSelectCase
}) => {
  // SVG Workspace Dimensions
  const width = 800;
  const height = 320;
  const paddingX = 60;

  // Nodes calculations
  const graphData = useMemo(() => {
    // 1. Center Node (Target case)
    const centerNode = {
      x: width / 2,
      y: height / 2,
      label: activeCase.citation,
      fullTitle: activeCase.title,
      id: activeCase.id,
      isCenter: true
    };

    // 2. Left Nodes (Cases cited by the center case - Antecedents)
    // Map existing cases or show citations strings
    const leftCitations = activeCase.citations || [];
    const leftNodes = leftCitations.map((cit, idx) => {
      const matchedCase = allCases.find(c => c.citation === cit || cit.includes(c.title));
      
      // Distribute y coordinates evenly
      const spacingY = height / (leftCitations.length + 1);
      return {
        x: paddingX + 100,
        y: spacingY * (idx + 1),
        label: cit.length > 25 ? cit.substring(0, 25) + '...' : cit,
        fullTitle: cit,
        id: matchedCase?.id || null,
        treatment: 'neutral',
        isCenter: false,
        direction: 'left' as const
      };
    });

    // 3. Right Nodes (Cases citing the center case - Subsequent Citations)
    const rightCitations = activeCase.subsequentCitations || [];
    const rightNodes = rightCitations.map((sub, idx) => {
      // Distribute y coordinates evenly
      const spacingY = height / (rightCitations.length + 1);
      return {
        x: width - paddingX - 100,
        y: spacingY * (idx + 1),
        label: sub.citation,
        fullTitle: sub.title,
        id: sub.id,
        treatment: sub.treatment,
        isCenter: false,
        direction: 'right' as const
      };
    });

    return { centerNode, leftNodes, rightNodes };
  }, [activeCase, allCases, width, height]);

  // Helper to draw curved bezier connection paths
  const drawBezier = (x1: number, y1: number, x2: number, y2: number) => {
    const controlX = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${controlX} ${y1}, ${controlX} ${y2}, ${x2} ${y2}`;
  };

  const getTreatmentColor = (treatment: string) => {
    switch (treatment) {
      case 'followed': return 'var(--color-followed)';
      case 'distinguished': return 'var(--color-distinguished)';
      case 'overruled': return 'var(--color-overruled)';
      default: return 'var(--color-neutral)';
    }
  };

  const getTreatmentLabelColor = (treatment: string) => {
    switch (treatment) {
      case 'followed': return '#10b981';
      case 'distinguished': return '#f59e0b';
      case 'overruled': return '#f43f5e';
      default: return 'var(--color-neutral)';
    }
  };

  return (
    <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      
      {/* Title */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 700, margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GitCommit size={18} style={{ color: 'var(--accent-sky)' }} />
            Interactive Citator Network Graph
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '11px', marginTop: '2px' }}>
            Visualizing legal precedent and authority connections. Solid links represent clickable indexed cases.
          </p>
        </div>

        {/* Legend */}
        <div style={{ display: 'flex', gap: '12px', fontSize: '10px', textTransform: 'uppercase', fontWeight: 600 }}>
          <span style={{ color: 'var(--color-followed)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-followed)' }}></span>
            Followed
          </span>
          <span style={{ color: 'var(--color-distinguished)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-distinguished)' }}></span>
            Distinguished
          </span>
          <span style={{ color: 'var(--color-overruled)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-overruled)' }}></span>
            Overruled
          </span>
        </div>
      </div>

      {/* SVG Canvas Area */}
      <div style={{ 
        position: 'relative', 
        backgroundColor: 'var(--bg-app)', 
        border: '1px solid var(--border-subtle)', 
        borderRadius: '8px', 
        overflow: 'hidden',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        
        {/* Helper overlays */}
        <div style={{ position: 'absolute', left: '20px', top: '15px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>
          <span>CITED ANTECEDENTS</span>
        </div>
        <div style={{ position: 'absolute', right: '20px', top: '15px', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>
          <span>SUBSEQUENT JUDICIAL TREATMENT</span>
        </div>

        <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} style={{ maxWidth: '100%' }}>
          
          {/* Defs for gradients & markers */}
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="rgba(184, 134, 11, 0.35)" />
            </marker>
            {['followed', 'distinguished', 'overruled', 'neutral'].map(t => (
              <marker 
                key={t}
                id={`arrow-${t}`} 
                viewBox="0 0 10 10" 
                refX="24" 
                refY="5" 
                markerWidth="6" 
                markerHeight="6" 
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={getTreatmentColor(t)} fillOpacity="0.6" />
              </marker>
            ))}
          </defs>

          {/* 1. Draw Paths (Bezier Connections) */}
          
          {/* Left connections (Cites -> Center) */}
          {graphData.leftNodes.map((node, i) => (
            <g key={`path-left-${i}`}>
              <path
                d={drawBezier(node.x, node.y, graphData.centerNode.x, graphData.centerNode.y)}
                fill="none"
                stroke={node.id ? 'var(--accent-sky)' : 'rgba(148, 163, 184, 0.5)'}
                strokeWidth={node.id ? 2 : 1.2}
                strokeOpacity={node.id ? 0.75 : 0.55}
                markerEnd="url(#arrow)"
              />
              {/* Animating precedent flows for indexed cases */}
              {node.id && (
                <path
                  d={drawBezier(node.x, node.y, graphData.centerNode.x, graphData.centerNode.y)}
                  fill="none"
                  stroke="var(--accent-sky)"
                  strokeWidth={2}
                  strokeDasharray="8 12"
                  strokeDashoffset="100"
                  strokeOpacity="0.8"
                  style={{ animation: 'precedentFlow 8s linear infinite' }}
                />
              )}
            </g>
          ))}

          {/* Right connections (Center -> Cites By) */}
          {graphData.rightNodes.map((node, i) => (
            <g key={`path-right-${i}`}>
              <path
                d={drawBezier(graphData.centerNode.x, graphData.centerNode.y, node.x, node.y)}
                fill="none"
                stroke={getTreatmentColor(node.treatment)}
                strokeWidth={2}
                strokeOpacity={0.5}
                markerEnd={`url(#arrow-${node.treatment})`}
              />
              {/* Animated flowing dash lines */}
              <path
                d={drawBezier(graphData.centerNode.x, graphData.centerNode.y, node.x, node.y)}
                fill="none"
                stroke={getTreatmentColor(node.treatment)}
                strokeWidth={2.5}
                strokeDasharray="6 15"
                strokeDashoffset="100"
                strokeOpacity="0.8"
                style={{ animation: 'precedentFlow 8s linear infinite' }}
              />
            </g>
          ))}

          {/* 2. Draw Nodes */}

          {/* Left Nodes (Antecedents) */}
          {graphData.leftNodes.map((node, i) => (
            <g 
              key={`node-left-${i}`}
              transform={`translate(${node.x}, ${node.y})`}
              onClick={() => node.id && onSelectCase(node.id)}
              style={{ cursor: node.id ? 'pointer' : 'default' }}
            >
              <circle
                r="6"
                fill={node.id ? 'var(--accent-sky)' : 'rgba(148, 163, 184, 0.6)'}
                stroke={node.id ? 'rgba(212, 175, 55, 0.35)' : 'rgba(148, 163, 184, 0.15)'}
                strokeWidth={node.id ? 8 : 1.5}
                className={node.id ? 'graph-node-pulse' : ''}
              />
              <text
                x="-14"
                y="4"
                textAnchor="end"
                fill={node.id ? 'var(--text-primary)' : 'var(--text-muted)'}
                style={{ 
                  fontSize: '11px', 
                  fontFamily: 'var(--font-sans)', 
                  fontWeight: node.id ? 600 : 400,
                  transition: 'var(--transition-smooth)'
                }}
              >
                {node.label}
              </text>
            </g>
          ))}

          {/* Right Nodes (Subsequent Citations) */}
          {graphData.rightNodes.map((node, i) => {
            const hasIndex = allCases.some(c => c.id === node.id);
            return (
              <g 
                key={`node-right-${i}`}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => hasIndex && onSelectCase(node.id)}
                style={{ cursor: hasIndex ? 'pointer' : 'default' }}
              >
                <circle
                  r="6"
                  fill={getTreatmentColor(node.treatment)}
                  stroke={getTreatmentColor(node.treatment)}
                  strokeOpacity={hasIndex ? 0.35 : 0.15}
                  strokeWidth={hasIndex ? 8 : 1}
                  className={hasIndex ? 'graph-node-pulse' : ''}
                />
                <text
                  x="14"
                  y="4"
                  textAnchor="start"
                  fill={hasIndex ? 'var(--text-primary)' : 'var(--text-muted)'}
                  style={{ 
                    fontSize: '11px', 
                    fontFamily: 'var(--font-sans)', 
                    fontWeight: hasIndex ? 600 : 400 
                  }}
                >
                  {node.label}
                </text>
                
                {/* Visual treatment label pill */}
                <text
                  x="14"
                  y="18"
                  textAnchor="start"
                  fill={getTreatmentLabelColor(node.treatment)}
                  style={{ 
                    fontSize: '8px', 
                    fontFamily: 'var(--font-sans)', 
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em'
                  }}
                >
                  {node.treatment}
                </text>
              </g>
            );
          })}

          {/* Center Node (Active case) */}
          <g transform={`translate(${graphData.centerNode.x}, ${graphData.centerNode.y})`}>
            {/* Soft pulsing outline rings */}
            <circle
              r="28"
              fill="rgba(14, 165, 233, 0.05)"
              stroke="var(--accent-sky)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              style={{ animation: 'spinClockwise 20s linear infinite' }}
            />
            <circle
              r="18"
              fill="var(--bg-app)"
              stroke="var(--accent-sky)"
              strokeWidth="2.5"
              style={{ filter: 'drop-shadow(0 0 12px var(--accent-sky))' }}
            />
            {/* Citator Signal Icon inside Center Node */}
            <text
              y="5"
              textAnchor="middle"
              fill="var(--accent-sky)"
              style={{ fontSize: '14px', fontWeight: 800, fontFamily: 'var(--font-mono)' }}
            >
              ⚖️
            </text>

            <rect
              x="-60"
              y="22"
              width="120"
              height="20"
              rx="4"
              fill="var(--bg-sidebar)"
              stroke="var(--border-subtle)"
              strokeWidth="1"
            />
            <text
              y="35"
              textAnchor="middle"
              fill="#ffffff"
              style={{ fontSize: '10px', fontWeight: 700, fontFamily: 'var(--font-sans)' }}
            >
              {graphData.centerNode.label}
            </text>
          </g>
          
        </svg>

        {/* Dynamic Precedent Flow CSS Animation */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes precedentFlow {
            to {
              stroke-dashoffset: 0;
            }
          }
          @keyframes spinClockwise {
            to {
              transform: rotate(360deg);
            }
          }
        `}} />
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
        <div className="glass-panel" style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px', backgroundColor: 'var(--accent-sky-glow)', borderLeft: '3px solid var(--accent-sky)' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>CITED ANTECEDENTS</span>
          <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--accent-sky)' }}>
            {activeCase.citations.length} cases
          </span>
        </div>
        <div className="glass-panel" style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px', backgroundColor: 'var(--color-followed-bg)', borderLeft: '3px solid var(--color-followed)' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>SUBSEQUENT INDEXED CITATIONS</span>
          <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-followed)' }}>
            {activeCase.subsequentCitations.filter(c => c.treatment === 'followed').length} followed
          </span>
        </div>
        <div className="glass-panel" style={{ flex: 1, padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px', backgroundColor: 'var(--color-distinguished-bg)', borderLeft: '3px solid var(--color-distinguished)' }}>
          <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontWeight: 600 }}>DISTINGUISHED OR CRITIQUED</span>
          <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--color-distinguished)' }}>
            {activeCase.subsequentCitations.filter(c => c.treatment === 'distinguished' || c.treatment === 'overruled').length} treatments
          </span>
        </div>
      </div>

    </div>
  );
};
