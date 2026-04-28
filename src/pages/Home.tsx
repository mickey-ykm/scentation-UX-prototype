import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Search, Navigation, ExternalLink, ArrowRight, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { STATIONS, SUBSCRIPTION_PLANS } from '../data/mockData';

export default function Home() {
  const { t } = useTranslation();
  const [showLocationPrompt, setShowLocationPrompt] = useState(false);
  const [locationGranted, setLocationGranted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFragrance, setSelectedFragrance] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState(5);

  useEffect(() => {
    const hasAsked = sessionStorage.getItem('locationPromptShown');
    if (!hasAsked) {
      setShowLocationPrompt(true);
    } else {
      setLocationGranted(sessionStorage.getItem('locationGranted') === 'true');
    }
  }, []);

  const handleAllowLocation = () => {
    sessionStorage.setItem('locationPromptShown', 'true');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationGranted(true);
          sessionStorage.setItem('locationGranted', 'true');
          setShowLocationPrompt(false);
        },
        (error) => {
          console.error("Error getting location", error);
          setShowLocationPrompt(false);
        }
      );
    } else {
      setShowLocationPrompt(false);
    }
  };

  const handleDenyLocation = () => {
    sessionStorage.setItem('locationPromptShown', 'true');
    sessionStorage.setItem('locationGranted', 'false');
    setShowLocationPrompt(false);
  };

  const allFragrances = Array.from(
    new Map(
      STATIONS.flatMap(s => s.fragrances).map(f => [f.id, f])
    ).values()
  );

  const filteredStations = STATIONS.filter(station => {
    const matchesSearch = station.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          station.address.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFragrance = selectedFragrance 
      ? station.fragrances.some(f => f.id === selectedFragrance)
      : true;
    return matchesSearch && matchesFragrance;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-10"
    >
      <AnimatePresence>
        {showLocationPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl"
            >
              <div className="bg-stone-100 w-12 h-12 rounded-full flex items-center justify-center text-stone-600 mb-4">
                <Navigation size={24} />
              </div>
              <h3 className="text-xl font-serif font-bold text-stone-900 mb-2">{t('home.locationPrompt.title')}</h3>
              <p className="text-stone-600 mb-6">
                {t('home.locationPrompt.description')}
              </p>
              <div className="space-y-3">
                <button
                  onClick={handleAllowLocation}
                  className="w-full bg-stone-900 text-white py-3 rounded-xl font-medium hover:bg-stone-800 transition-colors"
                >
                  {t('home.locationPrompt.allow')}
                </button>
                <button
                  onClick={handleDenyLocation}
                  className="w-full bg-stone-100 text-stone-600 py-3 rounded-xl font-medium hover:bg-stone-200 transition-colors"
                >
                  {t('home.locationPrompt.deny')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => {
          const santal = allFragrances.find(f => f.name.includes('Santal 33') || f.name.includes('Le Labo'));
          if (santal) {
            setSelectedFragrance(santal.id);
            document.getElementById('stations-section')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        className="w-full text-left block bg-[#2a2a2a] text-white rounded-3xl p-6 relative overflow-hidden group shadow-md transition-shadow hover:shadow-lg mt-4"
      >
        <div className="absolute top-0 right-0 -mt-8 -mr-8 text-white/10 group-hover:scale-110 transition-transform duration-500">
          <Sparkles size={140} />
        </div>
        <div className="relative z-10 flex flex-col items-start">
          <div className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mb-3">
            <Sparkles size={12} /> {t('home.newFragrance.badge')}
          </div>
          <h2 className="text-xl font-serif font-bold leading-tight mb-2 pr-4">
            {t('home.newFragrance.title')}
          </h2>
          <p className="text-stone-300 text-sm mb-5 pr-4">
            {t('home.newFragrance.subtitle')}
          </p>
          <div className="inline-flex items-center gap-2 text-sm font-medium bg-white text-[#2a2a2a] px-5 py-2 rounded-full shadow-sm group-hover:bg-stone-100 transition-colors">
            {t('home.newFragrance.btn')} <ArrowRight size={16} />
          </div>
        </div>
      </button>

      <a
        href="https://www.theclub.com.hk/"
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-[#002f6c] text-white rounded-3xl p-6 relative overflow-hidden group shadow-md transition-shadow hover:shadow-lg mt-4"
      >
        <div className="absolute top-0 right-0 -mt-8 -mr-8 text-white/10 group-hover:scale-110 transition-transform duration-500">
          <Sparkles size={140} />
        </div>
        <div className="relative z-10 flex flex-col items-start">
          <div className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-2.5 py-1 rounded-md uppercase tracking-wider mb-3">
            <Sparkles size={12} /> {t('home.partner.badge')}
          </div>
          <h2 className="text-xl font-serif font-bold leading-tight mb-2 pr-4">
            {t('home.partner.title')}
          </h2>
          <p className="text-blue-100 text-sm mb-5 pr-4">
            {t('home.partner.subtitle')}
          </p>
          <div className="inline-flex items-center gap-2 text-sm font-medium bg-white text-[#002f6c] px-5 py-2 rounded-full shadow-sm group-hover:bg-blue-50 transition-colors">
            {t('home.partner.btn')} <ExternalLink size={16} />
          </div>
        </div>
      </a>

      <section className="text-center space-y-4 pt-4">
        <h1 className="text-4xl font-serif font-bold leading-tight text-stone-900">
          {t('home.hero.title1')}<br />{t('home.hero.title2')}
        </h1>
        <p className="text-stone-500 text-lg max-w-xs mx-auto">
          {t('home.hero.subtitle')}
        </p>
      </section>

      <section className="bg-stone-100 rounded-3xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-4 -mr-4 text-stone-200 opacity-50">
          <Sparkles size={120} />
        </div>
        <h2 className="text-2xl font-serif font-bold mb-2 relative z-10">{t('home.packages.title')}</h2>
        <p className="text-stone-600 mb-6 relative z-10">{t('home.packages.subtitle')}</p>
        
        <div className="space-y-4 relative z-10">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <div key={plan.id} className={`bg-white p-5 rounded-2xl border ${plan.popular ? 'border-stone-900 shadow-md' : 'border-stone-200'}`}>
              {plan.popular && (
                <span className="bg-stone-900 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full absolute -mt-8 ml-2">
                  {t('home.packages.popular')}
                </span>
              )}
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <span className="font-serif font-bold text-xl">${plan.price}</span>
              </div>
              <p className="text-sm text-stone-500 mb-4 px-1">{plan.sprays} {t('home.packages.valid')}</p>
              <Link
                to="/login"
                className={`w-full py-2 rounded-full font-medium text-sm flex justify-center items-center gap-2 ${
                  plan.popular ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-900'
                }`}
              >
                {t('home.packages.buy')} <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="stations-section" className="space-y-6 pt-4">
        <header>
          <h2 className="text-3xl font-serif font-bold text-stone-900">{t('home.find.title')}</h2>
          <p className="text-stone-500">{t('home.find.subtitle')}</p>
        </header>

        <div className="space-y-3">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={20} className="text-stone-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 bg-white border border-stone-200 rounded-2xl text-lg focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-all shadow-sm"
              placeholder={t('home.find.search')}
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6">
            <button
              onClick={() => setSelectedFragrance(null)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                selectedFragrance === null 
                  ? 'bg-stone-900 text-white border-stone-900' 
                  : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
              }`}
            >
              {t('home.find.allScents')}
            </button>
            {allFragrances.map(fragrance => (
              <button
                key={fragrance.id}
                onClick={() => setSelectedFragrance(fragrance.id)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  selectedFragrance === fragrance.id 
                    ? 'bg-stone-900 text-white border-stone-900' 
                    : 'bg-white text-stone-600 border-stone-200 hover:border-stone-300'
                }`}
              >
                {fragrance.name}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-stone-200 h-64 rounded-3xl overflow-hidden relative border border-stone-300 shadow-inner">
          <iframe 
            src="https://maps.google.com/maps?q=Hong+Kong&t=&z=12&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy"
            title="Google Maps"
          ></iframe>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-serif font-bold">
              {t(filteredStations.length === 1 ? 'home.find.location_one' : 'home.find.location_other', { count: filteredStations.length })}
            </h3>
            {locationGranted && <span className="text-xs text-stone-600 font-medium flex items-center gap-1"><Navigation size={12}/> {t('home.find.sorted')}</span>}
          </div>
          
          {filteredStations.length === 0 ? (
            <div className="text-center py-8 text-stone-500">
              {t('home.find.noResults')}
            </div>
          ) : (
            <div className="space-y-3">
              {filteredStations.slice(0, visibleCount).map((station) => (
                <div
                  key={station.id}
                  className="block bg-white p-4 rounded-2xl border border-stone-200 hover:border-stone-300 transition-colors shadow-sm relative group"
                >
                  <Link to={`/station/${station.id}`} className="absolute inset-0 z-0"></Link>
                  <div className="flex items-start gap-3 relative z-10 pointer-events-none">
                    <div className="bg-stone-100 p-3 rounded-xl text-stone-500">
                      <MapPin size={24} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-stone-900">{station.name}</h4>
                      <p className="text-sm text-stone-500 mb-2">{station.address}</p>
                      <div className="flex gap-2">
                        <span className="text-xs bg-stone-100 text-stone-700 px-2 py-1 rounded-md font-medium">
                          {station.fragrances.length} {t('home.find.scents')}
                        </span>
                        <span className="text-xs bg-stone-100 text-stone-600 px-2 py-1 rounded-md font-medium">
                          {locationGranted ? '0.5 km' : t('home.find.distanceUnknown')}
                        </span>
                      </div>
                    </div>
                    <a 
                      href={`https://www.google.com/maps/dir/?api=1&destination=${station.lat},${station.lng}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-colors pointer-events-auto"
                      title={t('home.find.directions')}
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Navigation size={20} />
                    </a>
                  </div>
                </div>
              ))}
              {visibleCount < filteredStations.length && (
                <button
                  onClick={() => setVisibleCount(prev => prev + 5)}
                  className="w-full bg-stone-100 text-stone-900 py-3 rounded-2xl font-medium hover:bg-stone-200 transition-colors mt-4"
                >
                  {t('home.find.viewMore')}
                </button>
              )}
            </div>
          )}
        </div>
      </section>
    </motion.div>
  );
}
