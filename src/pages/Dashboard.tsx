import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { MapPin, ArrowRight, Sparkles, Droplets } from 'lucide-react';
import { STATIONS, SUBSCRIPTION_PLANS } from '../data/mockData';
import { useTranslation } from 'react-i18next';

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  if (!user) {
    navigate('/login');
    return null;
  }

  const expireDate = new Date(new Date().setMonth(new Date().getMonth() + 1)).toLocaleDateString(i18n.language === 'en' ? 'en-US' : 'zh-HK', { month: 'short', day: 'numeric', year: 'numeric' });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-8"
    >
      <header className="pt-6">
        <h1 className="text-3xl font-serif font-bold text-stone-900">{t('dashboard.title')}</h1>
        <p className="text-stone-500">{t('dashboard.subtitle')}</p>
      </header>

      <section className="bg-stone-900 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 text-stone-800 opacity-50">
          <Droplets size={160} />
        </div>
        <div className="relative z-10 flex flex-col h-full justify-between">
          <div>
            <p className="text-stone-400 text-sm font-medium uppercase tracking-wider mb-1">{t('dashboard.available')}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-serif font-bold">{user.tokens}</span>
              <span className="text-stone-400 font-medium">{t('dashboard.tokens')}</span>
            </div>
            {user.tokens > 0 && (
              <p className="text-stone-400 text-xs mt-2">
                {t('dashboard.expire', { date: expireDate })}
              </p>
            )}
          </div>
          
          {user.tokens === 0 ? (
            <div className="mt-8">
              <p className="text-sm text-stone-300 mb-4">{t('dashboard.out_of_sprays')}</p>
              <Link to="/subscription" className="bg-white text-stone-900 px-6 py-3 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-stone-100 transition-colors">
                {t('dashboard.get_more')} <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="mt-8">
              <Link to="/" className="bg-white text-stone-900 px-6 py-3 rounded-full font-medium text-sm inline-flex items-center gap-2 hover:bg-stone-100 transition-colors">
                {t('dashboard.find_station')} <MapPin size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {!user.subscriptionPlan && (
        <section className="bg-stone-100 rounded-3xl p-6 border border-stone-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-4 -mr-4 text-stone-300 opacity-50">
            <Sparkles size={120} />
          </div>
          <h2 className="text-xl font-serif font-bold text-stone-900 mb-2 relative z-10">{t('dashboard.topup_title')}</h2>
          <p className="text-stone-700 text-sm mb-6 relative z-10 max-w-[80%]">{t('dashboard.topup_subtitle')}</p>
          
          <div className="space-y-3 relative z-10">
            {SUBSCRIPTION_PLANS.map((plan) => (
              <Link
                key={plan.id}
                to={`/subscription?plan=${plan.id}`}
                className="block bg-white p-4 rounded-2xl border border-stone-200 hover:border-stone-300 transition-colors shadow-sm"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-stone-900">{plan.name}</h3>
                    <p className="text-xs text-stone-600">{plan.sprays} {t('dashboard.days_30')}</p>
                  </div>
                  <span className="font-serif font-bold text-lg text-stone-900">${plan.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="text-2xl font-serif font-bold">{t('dashboard.nearby')}</h2>
          <Link to="/" className="text-sm text-stone-500 font-medium hover:text-stone-900">{t('dashboard.view_all')}</Link>
        </div>
        <div className="space-y-3">
          {STATIONS.slice(0, 3).map((station) => (
            <Link
              key={station.id}
              to={`/station/${station.id}`}
              className="block bg-white p-4 rounded-2xl border border-stone-200 hover:border-stone-300 transition-colors shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className="bg-stone-100 p-3 rounded-xl text-stone-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-stone-900">{station.name}</h3>
                  <p className="text-sm text-stone-500">{station.address}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
