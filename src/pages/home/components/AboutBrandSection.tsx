import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const AboutBrandSection = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal();

  const stats = [
    { icon: 'ri-microscope-line', label: t('about.stat1') },
    { icon: 'ri-shield-check-line', label: t('about.stat2') },
    { icon: 'ri-test-tube-line', label: t('about.stat3') },
    { icon: 'ri-temp-hot-line', label: t('about.stat4') },
    { icon: 'ri-global-line', label: t('about.stat5') },
  ];

  return (
    <section className="bg-background-50 py-20 md:py-28">
      <div ref={ref} className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="relative">
            <div className="rounded-2xl overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Minimalist%20Korean%20skincare%20formulation%20laboratory%20with%20white%20surfaces%20and%20glass%20beakers%2C%20soft%20natural%20lighting%2C%20clean%20sterile%20environment%2C%20professional%20scientific%20equipment%2C%20editorial%20photography%2C%20premium%20clinical%20aesthetic%2C%20no%20people%20visible&width=1200&height=900&seq=trandmi-about-lab&orientation=landscape"
                alt="Trandmi R&D Laboratory"
                className="w-full h-[400px] md:h-[520px] object-cover object-top"
              />
            </div>
            <div className="absolute bottom-6 left-6 inline-flex items-center gap-2 px-4 py-2.5 bg-background-50/90 backdrop-blur-sm rounded-xl border border-background-300/40">
              <div className="w-2 h-2 rounded-full bg-accent-500"></div>
              <span className="text-[13px] font-semibold text-foreground-900 whitespace-nowrap">5+ ans d'expertise</span>
            </div>
          </div>

          <div>
            <h2 className="text-[32px] md:text-[40px] font-heading font-bold text-foreground-950 leading-tight">
              {t('about.title')}{' '}
              <span className="text-accent-500 font-serif-display italic font-medium">{t('about.titleAccent')}</span>
            </h2>
            <p className="mt-6 text-[15px] md:text-[16px] text-foreground-600 leading-relaxed max-w-[540px]">
              {t('about.description')}
            </p>

            <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center gap-2.5 p-4 rounded-xl bg-background-100 hover:bg-background-200/70 transition-colors duration-200"
                >
                  <div className="w-9 h-9 flex items-center justify-center rounded-full bg-accent-100/70">
                    <i className={`${stat.icon} text-accent-600 text-[16px]`}></i>
                  </div>
                  <span className="text-[11px] font-medium text-foreground-700 text-center leading-tight whitespace-nowrap">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

            <Link
              to="/laboratory"
              className="mt-8 inline-flex items-center text-[14px] font-medium text-foreground-700 hover:text-foreground-950 transition-colors duration-200 whitespace-nowrap"
            >
              Découvrir le laboratoire
              <i className="ri-arrow-right-line ml-2"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrandSection;