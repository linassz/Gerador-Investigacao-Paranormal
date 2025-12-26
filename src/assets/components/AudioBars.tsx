import React from 'react';

const AudioBars = () => (
  <div style={{ display: 'flex', gap: '4px', height: '32px', alignItems: 'flex-end', marginLeft: 'auto' }}>
    {[0, 1, 2, 3, 4].map((i) => (
      <div
        key={i}
        style={{
          width: '6px',
          backgroundColor: 'var(--color-primary)',
          animation: `pulse 0.8s infinite ease-in-out ${i * 0.1}s`,
          height: '10px'
        }}
      />
    ))}
  </div>
);

export default AudioBars;