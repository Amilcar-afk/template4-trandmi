import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <section className="relative bg-background-50 pt-[64px] min-h-screen flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 md:px-6 lg:px-10 pt-10 md:pt-16 pb-8">
        <div className="w-full max-w-[860px] mx-auto text-center animate-fade-in-up">
          <h1 className="text-[42px] md:text-[64px] lg:text-[72px] font-heading font-bold text-foreground-950 leading-[1.08] tracking-tight">
            {t('hero.titleLine1')}
            <br />
            <span className="text-accent-500 italic font-serif-display font-medium">
              {t('hero.titleLine2')}
            </span>
          </h1>

          <p className="mt-8 md:mt-10 text-[16px] md:text-[18px] text-foreground-600 leading-relaxed max-w-[600px] mx-auto">
            {t('hero.subtitle')}
          </p>

          <div className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary-500 text-background-50 text-[15px] font-medium rounded-lg hover:bg-primary-600 transition-all duration-300 whitespace-nowrap"
            >
              {t('hero.cta')}
              <i className="ri-arrow-right-line ml-2 text-lg"></i>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-background-100 text-foreground-800 text-[15px] font-medium rounded-lg hover:bg-background-200 transition-all duration-300 whitespace-nowrap"
            >
              {t('products.viewAll')}
            </Link>
          </div>

          <div className="mt-14 md:mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {[
              { icon: 'ri-flask-line', label: t('hero.trustBadge1') },
              { icon: 'ri-earth-line', label: t('hero.trustBadge2') },
              { icon: 'ri-drop-line', label: t('hero.trustBadge3') },
            ].map((badge, i) => (
              <div key={i} className="flex items-center gap-2.5 text-foreground-500">
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-accent-100/60">
                  <i className={`${badge.icon} text-accent-600 text-[15px]`}></i>
                </div>
                <span className="text-[13px] font-medium whitespace-nowrap">{badge.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 md:px-6 lg:px-10 pb-10 md:pb-16">
        <div className="w-full max-w-[1280px] mx-auto h-[280px] md:h-[420px] lg:h-[520px] rounded-3xl overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/20 z-10"></div>
          <img
            src="https://readdy.ai/api/search-image?query=Korean%20skincare%20laboratory%20interior%20with%20sterile%20white%20surfaces%20and%20glass%20equipment%2C%20macro%20product%20texture%20closeup%20of%20serum%20droplet%2C%20clean%20minimalist%20clinical%20environment%20with%20soft%20blue%20lighting%2C%20editorial%20photography%20style%2C%20professional%20dermo-cosmetic%20aesthetic%2C%20no%20people%20visible&width=2560&height=1080&seq=trandmi-hero-lab&orientation=landscape"
            alt="Trandmi Laboratory"
            className="w-full h-full object-cover object-top"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;