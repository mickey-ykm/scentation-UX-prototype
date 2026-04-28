import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowLeft, Droplets, AlertCircle, CheckCircle2, Loader2, X, Sparkles } from 'lucide-react';
import { STATIONS } from '../data/mockData';
import { useTranslation } from 'react-i18next';

export default function Station() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, deductToken } = useAuth();
  const { t } = useTranslation();
  
  const station = STATIONS.find(s => s.id === id);
  const [selectedFragrance, setSelectedFragrance] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [showUpsellModal, setShowUpsellModal] = useState(false);

  if (!station) {
    return <div className="p-6 text-center">{t('station.not_found')}</div>;
  }

  const handleSpray = () => {
    if (!selectedFragrance) return;

    if (!user || user.tokens <= 0) {
      setShowUpsellModal(true);
      return;
    }

    const fragrance = station.fragrances.find(f => f.id === selectedFragrance);
    if (!fragrance || fragrance.stock <= 0) {
      setStatus('error');
      setErrorMessage(t('station.error_stock'));
      return;
    }

    setStatus('processing');

    // Simulate API call to hardware
    setTimeout(() => {
      // Simulate 10% chance of hardware failure
      if (Math.random() < 0.1) {
        setStatus('error');
        setErrorMessage(t('station.error_hardware'));
        return;
      }

      // Try to deduct token
      if (deductToken()) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(t('station.error_tokens'));
      }
    }, 2000);
  };

  const handleOneOffPayment = () => {
    setShowUpsellModal(false);
    setStatus('processing');
    
    // Mock Stripe Checkout for one-off payment
    setTimeout(() => {
      // Simulate hardware dispensing after payment
      setTimeout(() => {
        if (Math.random() < 0.1) {
          setStatus('error');
          setErrorMessage(t('station.error_hardware_payment'));
          return;
        }
        setStatus('success');
      }, 1000);
    }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-stone-50 min-h-screen pb-24"
    >
      <div className="bg-white px-6 py-4 sticky top-16 z-40 border-b border-stone-200 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <div>
          <h1 className="text-xl font-serif font-bold text-stone-900">{station.name}</h1>
          <p className="text-sm text-stone-500 flex items-center gap-1">
            <MapPin size={14} /> {station.address}
          </p>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <h2 className="text-2xl font-serif font-bold">{t('station.title_select')}</h2>
        
        <div className="grid grid-cols-2 gap-4">
          {station.fragrances.map((fragrance) => {
            const isSelected = selectedFragrance === fragrance.id;
            const isOutOfStock = fragrance.stock <= 0;
            
            return (
              <button
                key={fragrance.id}
                onClick={() => !isOutOfStock && setSelectedFragrance(fragrance.id)}
                disabled={isOutOfStock}
                className={`relative text-left rounded-2xl overflow-hidden border-2 transition-all ${
                  isSelected ? 'border-stone-900 shadow-md' : 'border-transparent bg-white shadow-sm'
                } ${isOutOfStock ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-md'}`}
              >
                <div className="aspect-square bg-stone-100 relative">
                  <img src={fragrance.image} alt={fragrance.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-white/80 flex items-center justify-center backdrop-blur-sm">
                      <span className="bg-stone-900 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">{t('station.out_of_stock')}</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs text-stone-500 font-medium uppercase tracking-wider mb-1">{fragrance.brand}</p>
                  <h3 className="font-bold text-stone-900 leading-tight mb-2">{fragrance.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="font-serif font-bold">${fragrance.price}</span>
                    <span className={`text-xs font-medium px-2 py-1 rounded-md ${
                      fragrance.stock > 5 ? 'bg-stone-100 text-stone-700' : 
                      fragrance.stock > 0 ? 'bg-amber-50 text-amber-700' : 'bg-stone-100 text-stone-500'
                    }`}>
                      {fragrance.stock > 0 ? t('station.left', { count: fragrance.stock }) : t('station.empty')}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Bar */}
      <AnimatePresence>
        {selectedFragrance && status === 'idle' && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-20 left-0 right-0 p-4 z-50 pointer-events-none"
          >
            <div className="max-w-md mx-auto bg-stone-900 text-white rounded-2xl p-4 shadow-xl pointer-events-auto flex items-center justify-between">
              <div>
                <p className="text-sm text-stone-400 font-medium">{t('station.status_ready')}</p>
                <p className="font-bold">{t('station.token_required')}</p>
              </div>
              <button
                onClick={handleSpray}
                className="bg-white text-stone-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-stone-100 transition-colors"
              >
                <Droplets size={20} /> {t('station.btn_spray')}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Status Overlay */}
      <AnimatePresence>
        {status !== 'idle' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl"
            >
              {status === 'processing' && (
                <>
                  <div className="flex justify-center text-stone-900">
                    <Loader2 size={64} className="animate-spin" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-2">{t('station.connecting')}</h3>
                    <p className="text-stone-500">{t('station.sending_cmd')}</p>
                  </div>
                </>
              )}

              {status === 'success' && (
                <>
                  <div className="flex justify-center text-stone-900">
                    <CheckCircle2 size={64} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-2">{t('station.dispensing')}</h3>
                    <p className="text-stone-500">{t('station.place_wrist')}</p>
                  </div>
                  <button
                    onClick={() => {
                      setStatus('idle');
                      setSelectedFragrance(null);
                    }}
                    className="w-full bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-colors"
                  >
                    {t('station.btn_done')}
                  </button>
                </>
              )}

              {status === 'error' && (
                <>
                  <div className="flex justify-center text-red-500">
                    <AlertCircle size={64} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-serif font-bold mb-2">{t('station.oops')}</h3>
                    <p className="text-stone-500">{errorMessage}</p>
                  </div>
                  <button
                    onClick={() => setStatus('idle')}
                    className="w-full bg-stone-100 text-stone-900 py-4 rounded-2xl font-medium hover:bg-stone-200 transition-colors"
                  >
                    {t('station.try_again')}
                  </button>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upsell Modal */}
      <AnimatePresence>
        {showUpsellModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-stone-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full text-center space-y-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowUpsellModal(false)}
                className="absolute top-4 right-4 text-stone-400 hover:text-stone-900"
              >
                <X size={24} />
              </button>
              
              <div className="flex justify-center text-stone-900">
                <Sparkles size={48} />
              </div>
              <div>
                <h3 className="text-2xl font-serif font-bold mb-2">{t('station.upsell_title')}</h3>
                <p className="text-stone-500">
                  {user ? t('station.upsell_desc1') : t('station.upsell_desc2')}
                </p>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={() => navigate('/subscription')}
                  className="w-full bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-colors"
                >
                  {t('station.btn_topup')}
                </button>
                
                <div className="relative py-2">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-stone-200"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-stone-500">{t('station.or')}</span>
                  </div>
                </div>

                <button
                  onClick={handleOneOffPayment}
                  className="w-full bg-stone-100 text-stone-900 py-4 rounded-2xl font-medium hover:bg-stone-200 transition-colors flex items-center justify-center gap-2"
                >
                  {t('station.btn_pay', { price: station.fragrances.find(f => f.id === selectedFragrance)?.price })}
                </button>
                <p className="text-[10px] text-stone-400 uppercase tracking-wider mt-2">{t('station.poweredBy')}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
