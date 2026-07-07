import { useTranslation } from 'react-i18next';
import { testimonials } from '@/mocks/testimonials';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const TestimonialsSection = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal();

  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  const renderCard = (item: typeof testimonials[0], delay: number) => (
    <div
      key={item.id}
      className="bg-background-50 rounded-2xl p-5 md:p-6 transition-all duration-600"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 bg-accent-100">
          <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="min-w-0">
          <p className="text-[14px] font-semibold text-foreground-900 leading-tight whitespace-nowrap">{item.name}</p>
          <p className="text-[12px] text-foreground-400 whitespace-nowrap">{item.clinic}</p>
        </div>
      </div>
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: item.rating }).map((_, i) => (
          <i key={i} className="ri-star-fill text-accent-500 text-[13px]"></i>
        ))}
      </div>
      <p className="text-[14px] text-foreground-600 leading-relaxed italic">
        &ldquo;{item.text}&rdquo;
      </p>
    </div>
  );

  return (
    <section className="bg-background-200/70 py-20 md:py-28">
      <div ref={ref} className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className={`mb-14 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-100/70 text-secondary-800 text-[12px] font-medium whitespace-nowrap">
            {t('testimonials.label')}
          </span>
          <h2 className="mt-4 text-[32px] md:text-[44px] font-heading font-bold text-foreground-950 leading-tight max-w-[600px]">
            {t('testimonials.title')}{' '}
            <span className="text-accent-500 font-serif-display italic font-medium">
              {t('testimonials.titleHighlight')}
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="flex flex-col gap-5">
            {col1.map((item, i) => renderCard(item, i * 100))}
          </div>
          <div className="flex flex-col gap-5 mt-0 md:mt-8">
            {col2.map((item, i) => renderCard(item, i * 100 + 150))}
          </div>
          <div className="flex flex-col gap-5 mt-0 md:mt-4">
            {col3.map((item, i) => renderCard(item, i * 100 + 80))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;