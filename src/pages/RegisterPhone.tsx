import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { Phone, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function RegisterPhone() {
  const [countryCode, setCountryCode] = useState('+852');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const { updatePhone } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 8) {
      setError(t('registerPhone.error'));
      return;
    }
    updatePhone(`${countryCode} ${phone}`);
    navigate('/register/otp');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-6 flex-1 flex flex-col"
    >
      <div className="space-y-4 mb-8 pt-12">
        <h1 className="text-3xl font-serif font-bold text-stone-900">{t('registerPhone.title')}</h1>
        <p className="text-stone-500">{t('registerPhone.subtitle')}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-stone-700 mb-2">
            {t('registerPhone.mobile')}
          </label>
          <div className="relative flex flex-col sm:flex-row gap-3">
            <div className="relative w-full sm:w-[250px] shrink-0">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Phone size={20} className="text-stone-400" />
              </div>
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                className="block w-full pl-10 pr-2 py-4 bg-stone-100 border-transparent rounded-2xl text-lg focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900 transition-all appearance-none"
              >
                <option value="+852">+852 (HK)</option>
                <option value="+86">+86 (CN)</option>
                <option value="+1">+1 (US)</option>
                <option value="+44">+44 (UK)</option>
                <option value="+81">+81 (JP)</option>
              </select>
            </div>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setError('');
              }}
              className="block flex-1 px-4 py-4 bg-stone-100 border-transparent rounded-2xl text-lg focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900 transition-all"
              placeholder={t('registerPhone.placeholder')}
            />
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>

        <div className="mt-auto pt-8">
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-colors"
          >
            {t('registerPhone.btn')} <ArrowRight size={20} />
          </button>
        </div>
      </form>
    </motion.div>
  );
}
