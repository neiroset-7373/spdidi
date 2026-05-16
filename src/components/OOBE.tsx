import React, { useState, useEffect } from 'react';
import '../styles/OOBE.css';

interface OOBEProps {
  onComplete: (theme: string, iconStyle: string) => void;
}

const themes = [
  { id: 'white', name: 'Белая', color: '#ffffff', dark: false },
  { id: 'green', name: 'Зеленая', color: '#1b5e20', dark: true },
  { id: 'orange', name: 'Оранжевая', color: '#e65100', dark: true },
  { id: 'neon', name: 'Неоновая', color: '#00e5ff', dark: true },
  { id: 'blue', name: 'Голубая', color: '#0d47a1', dark: true },
];

const iconStyles = [
  { id: 'android', name: 'Android' },
  { id: 'wintozo', name: 'Wintozo Style' },
];

const OOBE: React.FC<OOBEProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [selectedTheme, setSelectedTheme] = useState('white');
  const [selectedIconStyle, setSelectedIconStyle] = useState('android');
  const [previewTheme, setPreviewTheme] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const whiteLogo = '/logos_for_razine_temi/Logo_WintoPhone_for_white_theme.jpg';
  const blackLogo = '/logos_for_razine_temi/Logo_WintoPhone_for_black_theme.png';

  const handleThemeHover = (themeId: string) => {
    setPreviewTheme(themeId);
  };

  const handleThemeLeave = () => {
    setPreviewTheme(null);
  };

  const handleThemeSelect = (themeId: string) => {
    setSelectedTheme(themeId);
  };

  const handleIconSelect = (iconId: string) => {
    setSelectedIconStyle(iconId);
  };

  const currentTheme = previewTheme || selectedTheme;

  const nextStep = () => {
    if (step < 2) {
      setStep(step + 1);
    }
  };

  useEffect(() => {
    if (step === 2) {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            onComplete(selectedTheme, selectedIconStyle);
            return 100;
          }
          return prev + 1.11; // ~9 seconds
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [step, onComplete, selectedTheme, selectedIconStyle]);

  return (
    <div className={`oobe-container theme-${currentTheme}`}>
      {step === 0 && (
        <div className="oobe-step welcome-step">
          <div className="logo-container">
            <img
              src={currentTheme === 'white' ? whiteLogo : blackLogo}
              alt="WintoPhone"
              className="oobe-logo"
            />
          </div>
          <h1 className="oobe-title">Добро пожаловать!</h1>
          <p className="oobe-subtitle">
            Настройте свой WintoPhone 1 за несколько простых шагов
          </p>
          <button className="oobe-button" onClick={nextStep}>
            Начать
          </button>
        </div>
      )}

      {step === 1 && (
        <div className="oobe-step theme-step">
          <h2 className="oobe-title">Выберите тему</h2>
          <div className="theme-grid">
            {themes.map((theme) => (
              <div
                key={theme.id}
                className={`theme-card ${selectedTheme === theme.id ? 'selected' : ''}`}
                onClick={() => handleThemeSelect(theme.id)}
                onMouseEnter={() => handleThemeHover(theme.id)}
                onMouseLeave={handleThemeLeave}
              >
                <div
                  className="theme-preview"
                  style={{ backgroundColor: theme.color }}
                >
                  {theme.dark && <div className="dark-overlay" />}
                </div>
                <span className="theme-name">{theme.name}</span>
              </div>
            ))}
          </div>

          <h3 className="oobe-subtitle icon-title">Стиль иконок</h3>
          <div className="icon-style-grid">
            {iconStyles.map((style) => (
              <div
                key={style.id}
                className={`icon-style-card ${selectedIconStyle === style.id ? 'selected' : ''}`}
                onClick={() => handleIconSelect(style.id)}
              >
                <span>{style.name}</span>
              </div>
            ))}
          </div>

          <button className="oobe-button" onClick={nextStep}>
            Продолжить
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="oobe-step preparing-step">
          <div className="spinner"></div>
          <h2 className="oobe-title">Подготовка устройства...</h2>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="progress-text">{Math.round(progress)}%</p>
        </div>
      )}
    </div>
  );
};

export default OOBE;
