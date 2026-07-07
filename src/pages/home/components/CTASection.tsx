import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const CTASection = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="relative bg-primary-900 overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 opacity-8">
        <img
          src="https://readdy.ai/api/search-image?query=Abstract%20soft%20gradient%20background%20with%20subtle%20white%20and%20blue%20tones%2C%20minimalist%20medical%20aesthetic%2C%20clean%20smooth%20texture%2C%20dark%20elegant%20atmosphere%2C%20no%20objects%2C%20pure%20abstract%20gradient&width=1920&height=800&seq=trandmi-cta-bg&orientation=landscape"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className={`relative z-10 w-full max-w-[760px] mx-auto px-4 md:px-6 text-center transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
        <h2 className="text-[30px] md:text-[44px] font-heading font-bold text-foreground-50 leading-tight">
          {t('cta.title')}
        </h2>
        <p className="mt-5 text-[16px] text-foreground-200 leading-relaxed max-w-[560px] mx-auto">
          {t('cta.subtitle')}
        </p>
        <Link
          to="/request-quote"
          className="mt-9 inline-flex items-center justify-center px-10 py-4 bg-background-50 text-primary-900 text-[15px] font-semibold rounded-lg hover:bg-background-100 transition-all duration-300 whitespace-nowrap"
        >
          {t('cta.button')}
          <i className="ri-arrow-right-line ml-2.5 text-lg"></i>
        </Link>
      </div>
    </section>
  );
};

export default CTASection;