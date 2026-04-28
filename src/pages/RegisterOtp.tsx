import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function RegisterOtp() {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const { user } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  useEffect(() => {
    if (!user?.phone) {
      navigate('/register/phone');
    }
  }, [user, navigate]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown(countdown - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return false;

    setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

    if (element.nextSibling && element.value !== '') {
      (element.nextSibling as HTMLInputElement).focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join('');
    if (code.length !== 6) {
      setError(t('registerOtp.error_length'));
      return;
    }
    
    setSuccess(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 2000);
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-6"
      >
        <div className="bg-stone-100 text-stone-600 p-6 rounded-full">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-stone-900">{t('registerOtp.verified_title')}</h1>
        <p className="text-stone-500 text-lg">{t('registerOtp.verified_subtitle')}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="p-6 flex-1 flex flex-col"
    >
      <div className="space-y-4 mb-12 pt-12">
        <h1 className="text-3xl font-serif font-bold text-stone-900">{t('registerOtp.title')}</h1>
        <p className="text-stone-500">{t('registerOtp.subtitle', { phone: user?.phone })}</p>
      </div>

      <div className="space-y-8 flex-1 flex flex-col">
        <div className="flex justify-between gap-2">
          {otp.map((data, index) => {
            return (
              <input
                className="w-12 h-16 bg-stone-100 border-transparent rounded-xl text-center text-2xl font-medium focus:bg-white focus:border-stone-900 focus:ring-2 focus:ring-stone-900 transition-all"
                type="text"
                name="otp"
                maxLength={1}
                key={index}
                value={data}
                onChange={e => handleChange(e.target, index)}
                onFocus={e => e.target.select()}
              />
            );
          })}
        </div>
        {error && <p className="text-sm text-red-600 text-center">{error}</p>}

        <div className="mt-auto pt-8 space-y-4">
          <button
            onClick={handleVerify}
            className="w-full flex items-center justify-center gap-2 bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-colors"
          >
            {t('registerOtp.btn')}
          </button>
          
          <p className="text-center text-sm text-stone-500">
            {t('registerOtp.not_received')}{' '}
            {countdown > 0 ? (
              <span className="text-stone-400 font-medium">{t('registerOtp.resend_in', { countdown })}</span>
            ) : (
              <button
                onClick={() => {
                  setCountdown(60);
                  // Mock resend logic here
                }}
                className="text-stone-900 font-medium hover:underline"
              >
                {t('registerOtp.resend')}
              </button>
            )}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
