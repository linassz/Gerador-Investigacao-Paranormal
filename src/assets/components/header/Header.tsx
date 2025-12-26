import React from 'react';

export const Header = () => (
    <header className="container" style={{textAlign: 'center', padding: '4rem 0'}}>
        {/* Adicionei 'text-glitch' para puxar o estilo vermelho e tremido */}
        <h1 className="text-glitch" style={{ fontSize: 'clamp(3rem, 6vw, 6rem)' }}>
            ORDEM PARANORMAL
        </h1>
        <h2 style={{ color: '#ff0000', letterSpacing: '0.2em', marginTop: '1rem' }}>
            GERADOR DE INVESTIGAÇÃO
        </h2>
    </header>
);

export default Header;