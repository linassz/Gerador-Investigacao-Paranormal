import { useState } from 'react';


import { generateInvestigation } from './utils/generator';
import type { Investigation, Difficulty } from './types';

// Importa o CSS
import '../styles/Global.css'

// --- IMAGENS DOS MEMBROS (PSIKOLERA) ---
import francoIcon from './assets/icons/francoIcon.jpg';
import aleIcon from './assets/icons/aleIcon.jpg';
import eloyIcon from './assets/icons/eloyIcon.jpg';
import cindyIcon from './assets/icons/cindyIcon.jpg';
import caioIcon from './assets/icons/caioIcon.jpg';

// --- OUTRAS IMAGENS (DECORAÇÃO) ---
import skullImg from './assets/images/skull.png';
import guitarImg from './assets/images/guitar.png';
import mapPinImg from './assets/images/map-pin.png';
import alertImg from './assets/images/alert.png';
import usersImg from './assets/images/users.png';
import eyeImg from './assets/images/eye.png';
import zapImg from './assets/images/zap.png';

// Pequeno componente para as barrinhas de áudio (criado aqui mesmo)
const AudioBars = () => (
  <div style={{ display: 'flex', gap: '4px', height: '20px', alignItems: 'flex-end', marginLeft: 'auto' }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <div key={i} style={{
        width: '4px', backgroundColor: '#ff0000', height: '10px',
        animation: `pulse 0.8s infinite ease-in-out ${i * 0.1}s`
      }} />
    ))}
  </div>
);

function App() {
  const [investigation, setInvestigation] = useState<Investigation | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty>('media');
  const [hasStarted, setHasStarted] = useState(false);

  const handleGenerate = () => {
    const newInvestigation = generateInvestigation(difficulty);
    setInvestigation(newInvestigation);
    setHasStarted(true);
  };

  const psikoleraMembers = [cindyIcon, francoIcon, aleIcon, eloyIcon, caioIcon];

  return (
    <>
      <div className="scanlines" />

      <div className="app-container">
        
        {/* === CABEÇALHO === */}
        <header className="app-header">
          <img src={skullImg} alt="Caveira" className="header-icon-img" style={{ display: 'inline-block', verticalAlign: 'middle', marginRight: '20px' }} />
          <div style={{ display: 'inline-block', verticalAlign: 'middle' }}>
            <h1 className="app-title text-glitch">ORDEM PARANORMAL</h1>
            <h2 className="app-subtitle">ROCK N' ROLL</h2>
          </div>
          <img src={skullImg} alt="Caveira" className="header-icon-img" style={{ display: 'inline-block', verticalAlign: 'middle', marginLeft: '20px' }} />
        </header>

        {/* === GRID DE MEMBROS === */}
        <div className="icon-grid icon-grid-5"> 
          {psikoleraMembers.map((imgSrc, i) => (
            <div key={i} className="icon-box">
              <img src={imgSrc} alt={`Membro ${i+1}`} className="grid-img" />
            </div>
          ))}
        </div>

        {/* === BOTÃO DE ENTRADA === */}
        {!hasStarted && (
          <div style={{ textAlign: 'center', margin: '4rem 0' }}>
            <button onClick={handleGenerate} className="btn-action">ENTRAR NO CAOS</button>
          </div>
        )}

        {/* === CONTROLO E RESULTADOS === */}
        {hasStarted && (
          <>
            {/* PAINEL DE DIFICULDADE */}
            <div className="difficulty-panel" style={{ width: '100%', maxWidth: '800px', marginBottom: '2rem' }}>
              <div className="difficulty-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                <h3 style={{ color: '#ff0000', margin: 0 }}>NÍVEL DE CAOS</h3>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {(['facil', 'media', 'dificil'] as Difficulty[]).map((d) => (
                    <button key={d} onClick={() => setDifficulty(d)}
                      className={`btn-option ${difficulty === d ? 'active' : ''}`}
                      style={{
                        padding: '10px 20px', border: '2px solid #ff0000',
                        background: difficulty === d ? '#ff0000' : 'transparent',
                        color: difficulty === d ? '#000' : '#ff0000', fontWeight: 'bold', textTransform: 'uppercase'
                      }}>
                      {d}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={handleGenerate} className="btn-action btn-full" style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '15px' }}>
                 <img src={guitarImg} alt="Guitarra" className="btn-icon-img" />
                 NOVA INVESTIGAÇÃO
                 <img src={skullImg} alt="Caveira" className="btn-icon-img" />
              </button>
            </div>

            {/* === AQUI ESTÁ O "DISPLAY" INTEGRADO === */}
            {investigation && (
              <div className="result-card" style={{ border: '4px solid #ff0000', background: 'rgba(0,0,0,0.9)', padding: '2rem', width: '100%', maxWidth: '1200px' }}>
                
                {/* LOCAL */}
                <div style={{ marginBottom: '2rem' }}>
                  <h3 className="section-title" style={{ fontSize: '2.5rem', color: '#ff0000', display: 'flex', alignItems: 'center', gap: '15px', textTransform: 'uppercase' }}>
                    <img src={mapPinImg} alt="Local" style={{ width: '40px' }} />
                    {investigation.location.name}
                  </h3>
                  <p style={{ color: '#ccc', fontSize: '1.2rem' }}>{investigation.location.desc}</p>
                </div>

                {/* GANCHO */}
                <div className="info-block" style={{ borderLeft: '8px solid #f59e0b', background: '#111', padding: '1.5rem', marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <img src={alertImg} alt="Alerta" style={{ width: '28px' }} />
                    <span style={{ color: '#f59e0b', fontWeight: 900, fontSize: '1.5rem' }}>GANCHO INICIAL</span>
                  </div>
                  <p style={{ fontSize: '1.2rem', color: '#fff' }}>{investigation.hook}</p>
                </div>

                {/* AMEAÇAS */}
                <div style={{ margin: '3rem 0' }}>
                  <h4 style={{ color: '#ff0000', fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <img src={skullImg} alt="Caveira" style={{ width: '32px' }} /> AMEAÇAS
                  </h4>
                  {investigation.threats.map((t, i) => (
                    <div key={i} style={{ borderLeft: '8px solid #ff0000', background: '#111', padding: '1.5rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                        <div>
                          <span style={{ fontWeight: 900, fontSize: '1.3rem', color: '#fff' }}>{t.name} </span>
                          <span style={{ background: '#ff0000', color: '#000', padding: '2px 8px', fontSize: '0.8rem', fontWeight: 'bold' }}>{t.element}</span>
                        </div>
                        <AudioBars />
                      </div>
                      <p style={{ color: '#aaa', fontSize: '1.1rem' }}>{t.desc}</p>
                    </div>
                  ))}
                </div>

                {/* NPCs */}
                <div style={{ margin: '3rem 0' }}>
                  <h4 style={{ color: '#ff0000', fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <img src={usersImg} alt="NPCs" style={{ width: '32px' }} /> NPCs
                  </h4>
                  {investigation.npcs.map((n, i) => (
                    <div key={i} style={{ borderLeft: '8px solid #3b82f6', background: '#111', padding: '1.5rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
                        <span style={{ fontWeight: 900, fontSize: '1.3rem', color: '#fff' }}>{n.name}</span>
                        <span style={{ background: '#3b82f6', color: '#fff', padding: '2px 8px', fontSize: '0.8rem', fontWeight: 'bold' }}>{n.role}</span>
                      </div>
                      <p style={{ color: '#aaa', fontSize: '1.1rem' }}>{n.trait}</p>
                    </div>
                  ))}
                </div>

                {/* PISTAS E COMPLICAÇÕES */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', color: '#a855f7', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <img src={eyeImg} alt="Pistas" style={{ width: '24px' }} /> PISTAS
                    </h4>
                    {investigation.clues.map((c, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '0.8rem' }}>
                        <span style={{ color: '#a855f7', fontWeight: 'bold' }}>{String(i + 1).padStart(2, '0')}</span>
                        <span style={{ color: '#ddd' }}>{c}</span>
                      </div>
                    ))}
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.5rem', color: '#f97316', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
                      <img src={zapImg} alt="Complicações" style={{ width: '24px' }} /> COMPLICAÇÕES
                    </h4>
                    {investigation.complications.map((c, i) => (
                      <div key={i} style={{ display: 'flex', gap: '10px', marginBottom: '0.8rem' }}>
                        <span style={{ color: '#f97316', fontWeight: 'bold' }}>{String(i + 1).padStart(2, '0')}</span>
                        <span style={{ color: '#ddd' }}>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}
          </>
        )}

        {/* RODAPÉ */}
        <footer style={{ textAlign: 'center', padding: '3rem', borderTop: '4px solid #ff0000', marginTop: '3rem', width: '100%' }}>
          <h2 style={{ fontSize: '3rem', color: '#ff0000' }}>2025</h2>
        </footer>
      </div>
    </>
  );
}

export default App;