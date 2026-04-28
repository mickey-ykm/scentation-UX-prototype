import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, MapPin, User, LogOut, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function Layout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { t, i18n } = useTranslation();

  const navItems = [
    { name: t('layout.nav.home'), path: '/', icon: Home },
    { name: t('layout.nav.account'), path: user ? '/dashboard' : '/login', icon: User },
  ];

  const handleLanguageChange = () => {
    const langs = ['en', 'zh-HK', 'zh-CN'];
    let currentLang = i18n.language;
    if (!langs.includes(currentLang)) {
      currentLang = currentLang.startsWith('zh') ? (currentLang.toLowerCase().includes('hk') || currentLang.toLowerCase().includes('tw') || currentLang.toLowerCase().includes('hant') ? 'zh-HK' : 'zh-CN') : 'en';
    }
    const currentIndex = langs.indexOf(currentLang);
    const nextIndex = (currentIndex + 1) % langs.length;
    i18n.changeLanguage(langs[nextIndex]);
  };

  const getLanguageLabel = (lang: string) => {
    if (lang === 'zh-HK') return '繁';
    if (lang === 'zh-CN') return '簡';
    return 'EN';
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 font-sans flex flex-col">
      <header className="bg-white border-b border-stone-200 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="text-xl font-serif font-bold tracking-tight">Scentation</Link>
          
          <nav className="flex items-center gap-4">
            <button 
              onClick={handleLanguageChange} 
              className="text-stone-400 hover:text-stone-900 mr-2 flex items-center gap-1"
              title="Change Language"
            >
              <Globe size={18} />
              <span className="text-xs font-medium">{getLanguageLabel(i18n.language)}</span>
            </button>
            {navItems.map((item) => {
              const isActive = (location.pathname === item.path && item.path === '/') || 
                               (item.path === '/' && location.pathname.startsWith('/station/')) ||
                               (location.pathname === item.path && item.path !== '/');
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                    isActive ? 'text-stone-900' : 'text-stone-400 hover:text-stone-600'
                  }`}
                  title={item.name}
                >
                  <item.icon size={20} />
                  <span className="hidden sm:inline">{item.name}</span>
                </Link>
              );
            })}
            {user && (
              <button onClick={logout} className="text-stone-400 hover:text-stone-900 ml-2" title="Logout">
                <LogOut size={20} />
              </button>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1 max-w-md mx-auto w-full pb-8 flex flex-col">
        <Outlet />
      </main>

      <footer className="bg-stone-900 text-stone-400 py-8 text-center text-sm mt-auto">
        <div className="max-w-md mx-auto px-4 space-y-4 flex flex-col items-center">
          <div className="flex justify-center gap-4 flex-wrap">
            <Link to="/about" className="hover:text-white transition-colors">{t('layout.footer.about')}</Link>
            <Link to="/terms" className="hover:text-white transition-colors">{t('layout.footer.terms')}</Link>
            <Link to="/privacy" className="hover:text-white transition-colors">{t('layout.footer.privacy')}</Link>
          </div>
          <p>{t('layout.footer.rights', { year: new Date().getFullYear() })}</p>
        </div>
      </footer>
    </div>
  );
}
