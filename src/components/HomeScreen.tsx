import React, { useState, useEffect } from 'react';
import '../styles/HomeScreen.css';

interface HomeScreenProps {
  theme: string;
  iconStyle: string;
  onOpenApp: (app: string) => void;
  installedApps: {id: string; name: string; icon: string}[];
}

const HomeScreen: React.FC<HomeScreenProps> = ({ theme, iconStyle, onOpenApp, installedApps }) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleAppInstalled = () => {
      window.location.reload();
    };
    
    window.addEventListener('appInstalled', handleAppInstalled);
    return () => window.removeEventListener('appInstalled', handleAppInstalled);
  }, []);

  const systemApps = [
    { id: 'qwerty_apps', name: 'Qwerty Apps', icon: '/apps_icons/system/store.png' },
    { id: 'settings', name: 'Настройки', icon: '/apps_icons/system/settings.jpeg' },
    { id: 'messages', name: 'Сообщения', icon: '/apps_icons/system/messages.jpg' },
    { id: 'dialer', name: 'Телефон', icon: '/apps_icons/system/dialer.jpg' },
    { id: 'camera', name: 'Камера', icon: '/apps_icons/system/camera.jpeg' },
    { id: 'gallery', name: 'Галерея', icon: '/apps_icons/system/gallery.webp' },
  ];

  const dockApps = [
    { id: 'camera', name: 'Камера', icon: '/apps_icons/system/camera.jpeg' },
    { id: 'messages', name: 'Сообщения', icon: '/apps_icons/system/messages.jpg' },
    { id: 'dialer', name: 'Телефон', icon: '/apps_icons/system/dialer.jpg' },
    { id: 'gallery', name: 'Галерея', icon: '/apps_icons/system/gallery.webp' },
  ];

  const allApps = [...systemApps, ...installedApps];

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('ru-RU', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  };

  return (
    <div className={`home-screen theme-${theme}`}>
      <div className="status-bar">
        <div className="status-time">{formatTime(currentTime)}</div>
        <div className="status-icons">
          <span className="signal-icon">📶</span>
          <span className="wifi-icon">📡</span>
          <span className="battery-icon"></span>
        </div>
      </div>

      <div className="lock-screen">
        <div className="clock-section">
          <div className="big-time">{formatTime(currentTime)}</div>
          <div className="big-date">{formatDate(currentTime)}</div>
        </div>
      </div>

      <div className="app-grid">
        {allApps.map((app, index) => (
          <div
            key={app.id}
            className="app-icon-wrapper"
            style={{ animationDelay: `${index * 0.05}s` }}
            onClick={() => onOpenApp(app.id)}
          >
            <div className={`app-icon ${iconStyle}-style`}>
              <img src={app.icon} alt={app.name} />
            </div>
            <span className="app-label">{app.name}</span>
          </div>
        ))}
      </div>

      <div className="dock">
        {dockApps.map((app, index) => (
          <div
            key={app.id}
            className="dock-icon-wrapper"
            style={{ animationDelay: `${index * 0.1}s` }}
            onClick={() => onOpenApp(app.id)}
          >
            <div className={`app-icon ${iconStyle}-style`}>
              <img src={app.icon} alt={app.name} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeScreen;
