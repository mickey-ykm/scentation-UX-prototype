import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Sparkles, MapPin } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function About() {
  const { i18n } = useTranslation();
  
  if (i18n.language === 'zh-HK') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="p-6 space-y-8"
      >
        <header className="pt-6 border-b border-stone-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-stone-900">關於我們</h1>
          <p className="text-stone-500 mt-2">重新定義探索香氣的體驗。</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-6 pb-8">
          <p className="text-lg font-medium text-stone-900">
            Scentation 是一個創新的 O2O (線上到線下) 平台，旨在讓頂級香水變得觸手可及、方便快捷，完美配合您的生活模式。
          </p>

          <p>
            我們相信，時刻保持迷人香氣不應成為負擔——您毋須攜帶笨重的玻璃香水樽，也毋須硬性購買單一昂貴的香水。我們在全城各大熱點設立了智能香氛站，讓您隨時隨地都能噴灑適量的奢華香水，瞬間煥然一新。
          </p>

          <div className="grid grid-cols-1 gap-6 my-8">
            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <Droplets size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">頂級香氣</h3>
                <p className="text-stone-600">精選世界級設計師及小眾品牌香水，讓您隨心選擇。</p>
              </div>
            </div>

            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">智能訂閱</h3>
                <p className="text-stone-600">靈活的代幣計劃，讓您每天自由切換不同香氣。</p>
              </div>
            </div>

            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">總在附近</h3>
                <p className="text-stone-600">我們的智能香氛站遍佈大型商場及交通樞紐，隨時為您服務。</p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-serif font-bold text-stone-900">我們的使命</h3>
          <p>
            透過智能科技與優雅設計，將奢華香水無縫融入現代忙碌的生活之中。無論您是趕赴會議、浪漫約會，還是只想在午後提神，Scentation 都在這裡，為您提供屬於您的標誌性香氣。
          </p>
        </div>
      </motion.div>
    );
  }

  if (i18n.language === 'zh-CN') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="p-6 space-y-8"
      >
        <header className="pt-6 border-b border-stone-200 pb-4">
          <h1 className="text-3xl font-serif font-bold text-stone-900">关于我们</h1>
          <p className="text-stone-500 mt-2">重新定义探索香气的体验。</p>
        </header>

        <div className="prose prose-stone text-sm text-stone-700 space-y-6 pb-8">
          <p className="text-lg font-medium text-stone-900">
            Scentation 是一个创新的 O2O (线上到线下) 平台，旨在让顶级香水变得触手可及、方便快捷，完美契合您的生活模式。
          </p>

          <p>
            我们相信，时刻保持迷人香气不应成为负担——您无需携带笨重的玻璃香水瓶，也无需只购买单一且昂贵的香水。我们在全城各大热点设立了智能香氛站，让您随时随地都能喷洒适量的奢华香水，瞬间焕然一新。
          </p>

          <div className="grid grid-cols-1 gap-6 my-8">
            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <Droplets size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">顶级香气</h3>
                <p className="text-stone-600">精选世界级设计师及小众品牌香水，让您随心选择。</p>
              </div>
            </div>

            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <Sparkles size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">智能订阅</h3>
                <p className="text-stone-600">灵活的代币计划，让您每天自由切换不同香气。</p>
              </div>
            </div>

            <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-stone-900 text-white p-3 rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold text-stone-900 mb-1">总在附近</h3>
                <p className="text-stone-600">我们的智能香氛站遍布大型商场及交通枢纽，随时为您服务。</p>
              </div>
            </div>
          </div>

          <h3 className="text-xl font-serif font-bold text-stone-900">我们的使命</h3>
          <p>
            通过智能科技与优雅设计，将奢华香水无缝融入现代忙碌的生活之中。无论您是赶赴会议、浪漫约会，还是只想在午后提神，Scentation 都在这里，为您提供属于您的标志性香气。
          </p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-6 space-y-8"
    >
      <header className="pt-6 border-b border-stone-200 pb-4">
        <h1 className="text-3xl font-serif font-bold text-stone-900">About Us</h1>
        <p className="text-stone-500 mt-2">Redefining fragrance discovery.</p>
      </header>

      <div className="prose prose-stone text-sm text-stone-700 space-y-6 pb-8">
        <p className="text-lg font-medium text-stone-900">
          Scentation is an innovative Online-to-Offline (O2O) platform designed to make premium fragrances accessible, convenient, and perfectly tailored to your lifestyle.
        </p>

        <p>
          We believe that smelling great shouldn't require carrying bulky glass bottles or committing to a single expensive scent. Our smart fragrance stations, strategically located across the city, allow you to dispense a perfect dose of luxury perfume whenever you need a refresh.
        </p>

        <div className="grid grid-cols-1 gap-6 my-8">
          <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-stone-900 text-white p-3 rounded-xl">
              <Droplets size={24} />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 mb-1">Premium Scents</h3>
              <p className="text-stone-600">Access a curated selection of world-class designer and niche fragrances.</p>
            </div>
          </div>

          <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-stone-900 text-white p-3 rounded-xl">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 mb-1">Smart Subscriptions</h3>
              <p className="text-stone-600">Flexible token plans that give you the freedom to switch scents every day.</p>
            </div>
          </div>

          <div className="bg-stone-100 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-stone-900 text-white p-3 rounded-xl">
              <MapPin size={24} />
            </div>
            <div>
              <h3 className="font-bold text-stone-900 mb-1">Always Nearby</h3>
              <p className="text-stone-600">Find our sleek dispensing stations in top malls and transit hubs.</p>
            </div>
          </div>
        </div>

        <h3 className="text-xl font-serif font-bold text-stone-900">Our Mission</h3>
        <p>
          To seamlessly integrate luxury fragrance into the modern, on-the-go lifestyle through smart technology and elegant design. Whether you're heading to a meeting, a date, or just want a mid-day lift, Scentation is there to provide your signature scent.
        </p>
      </div>
    </motion.div>
  );
}
