import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowLeft, CreditCard } from 'lucide-react';
import { SUBSCRIPTION_PLANS } from '../data/mockData';
import { useTranslation } from 'react-i18next';

export default function Subscription() {
  const [searchParams] = useSearchParams();
  const initialPlanId = searchParams.get('plan') || SUBSCRIPTION_PLANS[0].id;
  const [selectedPlan, setSelectedPlan] = useState(initialPlanId);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { t } = useTranslation();
  
  const { user, addTokens } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSubscribe = () => {
    setIsProcessing(true);
    
    // Mock Stripe Checkout
    setTimeout(() => {
      const plan = SUBSCRIPTION_PLANS.find(p => p.id === selectedPlan);
      if (plan) {
        addTokens(plan.sprays, plan.id);
      }
      setIsProcessing(false);
      setIsSuccess(true);
      
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-6 min-h-screen flex flex-col items-center justify-center text-center space-y-6 bg-stone-50"
      >
        <div className="bg-stone-100 text-stone-600 p-6 rounded-full">
          <CheckCircle2 size={64} />
        </div>
        <h1 className="text-3xl font-serif font-bold text-stone-900">{t('subscription.success_title')}</h1>
        <p className="text-stone-500 text-lg">{t('subscription.success_subtitle')}</p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="bg-stone-50 min-h-screen pb-24"
    >
      <div className="bg-white px-6 py-4 sticky top-0 z-40 border-b border-stone-200 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-stone-500 hover:text-stone-900 rounded-full hover:bg-stone-100 transition-colors">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-xl font-serif font-bold text-stone-900">{t('subscription.title')}</h1>
      </div>

      <div className="p-6 space-y-6">
        <div className="space-y-4">
          {SUBSCRIPTION_PLANS.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`w-full text-left p-6 rounded-3xl border-2 transition-all ${
                selectedPlan === plan.id
                  ? 'border-stone-900 bg-white shadow-md'
                  : 'border-transparent bg-white shadow-sm hover:shadow-md'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  {plan.popular && (
                    <span className="bg-stone-900 text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-full mb-2 inline-block">
                      {t('subscription.popular')}
                    </span>
                  )}
                  <h3 className="font-bold text-lg text-stone-900">{plan.name}</h3>
                </div>
                <div className="text-right">
                  <span className="font-serif font-bold text-2xl">${plan.price}</span>
                  <span className="text-sm text-stone-500 block">{t('subscription.one_off')}</span>
                </div>
              </div>
              <p className="text-stone-600 mb-4">{plan.description}</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="text-stone-500" />
                  {t('subscription.addedToBalance', { sprays: plan.sprays })}
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="text-stone-500" />
                  {t('subscription.premiumScents')}
                </li>
                <li className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckCircle2 size={16} className="text-stone-500" />
                  {t('subscription.valid30')}
                </li>
              </ul>
            </button>
          ))}
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-stone-200">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-stone-900 flex items-center gap-2">
              <CreditCard size={20} /> {t('subscription.paymentMethod')}
            </h3>
            <span className="text-[10px] font-medium text-stone-400 uppercase tracking-wider bg-stone-100 px-2 py-1 rounded-md">
              {t('subscription.poweredBy')}
            </span>
          </div>
          
          <div className="space-y-3">
            <label className="flex items-center justify-between p-4 rounded-xl border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" defaultChecked className="text-stone-900 focus:ring-stone-900" />
                <div className="w-10 h-6 bg-stone-200 rounded flex items-center justify-center text-[10px] font-bold text-stone-500">VISA</div>
                <span className="font-medium text-stone-700">Visa / Mastercard</span>
              </div>
            </label>
            
            <label className="flex items-center justify-between p-4 rounded-xl border border-stone-200 cursor-pointer hover:bg-stone-50 transition-colors">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" className="text-stone-900 focus:ring-stone-900" />
                <div className="w-10 h-6 bg-[#1677FF] rounded flex items-center justify-center text-[10px] font-bold text-white">支</div>
                <span className="font-medium text-stone-700">Alipay</span>
              </div>
            </label>
          </div>
        </div>

        <button
          onClick={handleSubscribe}
          disabled={isProcessing}
          className="w-full bg-stone-900 text-white py-4 rounded-2xl font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {isProcessing ? (
            <>{t('subscription.processing')}</>
          ) : (
            <>{t('subscription.payNow')}</>
          )}
        </button>
        <p className="text-center text-xs text-stone-400 mt-4">
          {t('subscription.agreement')}
        </p>
      </div>
    </motion.div>
  );
}
