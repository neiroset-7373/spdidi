import React from 'react';
import '../styles/SpidiClicker.css';

interface SpidiClickerProps {
  onClose: () => void;
  theme: string;
}

const SpidiClicker: React.FC<SpidiClickerProps> = ({ onClose, theme }) => {
  return (
    <div className={`spidi-clicker-app theme-${theme}`}>
      <div className="app-header">
        <button className="back-button" onClick={onClose}>←</button>
        <span className="app-title">Spidi Clicker</span>
        <div className="header-spacer" />
      </div>
      <div className="app-content">
        <iframe
          src="https://clicker31.vercel.app"
          title="Spidi Clicker"
          className="clicker-frame"
          allow="fullscreen"
        />
      </div>
    </div>
  );
};

export default SpidiClicker;
