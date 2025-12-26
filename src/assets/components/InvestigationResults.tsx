import React from 'react';
import { MapPin, AlertTriangle, Skull, Users, Eye, Zap } from 'lucide-react';
import AudioBars from './AudioBars';
import type { Investigation } from '../../types';

interface Props {
  data: Investigation;
}

export const InvestigationResults: React.FC<Props> = ({ data }) => {
  return (
    <div className="result-card">
      <h3 className="section-title" style={{ fontSize: '2.5rem' }}>
        <MapPin size={40} />
        {data.location.name}
      </h3>

      {/* GANCHO */}
      <div className="info-block" style={{ borderLeftColor: 'var(--color-secondary)' }}>
        <div className="info-header">
          <AlertTriangle color="var(--color-secondary)" />
          <span style={{ color: 'var(--color-secondary)', fontWeight: 900 }}>GANCHO</span>
        </div>
        <p>{data.hook}</p>
      </div>

      {/* AMEAÇAS */}
      <div style={{ margin: '2rem 0' }}>
        <h4 className="section-title"><Skull /> AMEAÇAS</h4>
        {data.threats.map((t, i) => (
          <div key={i} className="info-block">
            <div className="info-header">
              <span style={{ fontWeight: 900, fontSize: '1.2rem' }}>{t.name}</span>
              <span className="tag">{t.element}</span>
            </div>
            <p style={{ color: '#aaa', marginBottom: '1rem' }}>{t.desc}</p>
            <AudioBars />
          </div>
        ))}
      </div>

      {/* NPCs */}
      <div style={{ margin: '2rem 0' }}>
        <h4 className="section-title"><Users /> NPCs</h4>
        {data.npcs.map((n, i) => (
          <div key={i} className="info-block">
            <div className="info-header">
              <span style={{ fontWeight: 900, fontSize: '1.2rem' }}>{n.name}</span>
              <span className="tag" style={{ background: '#3b82f6', color: '#fff' }}>{n.role}</span>
            </div>
            <p style={{ color: '#aaa' }}>{n.trait}</p>
          </div>
        ))}
      </div>

      {/* PISTAS E COMPLICAÇÕES (GRID) */}
      <div className="grid-2-col">
        <div>
          <h4 className="section-title" style={{ fontSize: '1.5rem' }}><Eye /> PISTAS</h4>
          {data.clues.map((c, i) => (
            <div key={i} className="list-item">
              <span className="list-number">{String(i + 1).padStart(2, '0')}</span>
              <span>{c}</span>
            </div>
          ))}
        </div>
        <div>
          <h4 className="section-title" style={{ fontSize: '1.5rem' }}><Zap /> COMPLICAÇÕES</h4>
          {data.complications.map((c, i) => (
            <div key={i} className="list-item">
              <span className="list-number">{String(i + 1).padStart(2, '0')}</span>
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InvestigationResults;