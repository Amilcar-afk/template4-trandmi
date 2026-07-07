import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { featuredProducts } from '@/mocks/products';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const FeaturedProductsSection = () => {
  const { t } = useTranslation();
  const { ref, isVisible } = useScrollReveal();
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  };

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir === 'left' ? -340 : 340, behavior: 'smooth' });
    setTimeout(checkScroll, 400);
  };

  return (
    <section ref={ref} className="bg-background-100 py-20 md:py-28">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
        <div className={`flex items-end justify-between mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div>
            <h2 className="text-[32px] md:text-[40px] font-heading font-bold text-foreground-950 leading-tight">
              {t('products.title')}
              <span className="text-accent-500 font-serif-display italic font-medium ml-2">Sélection</span>
            </h2>
            <p className="mt-2 text-[15px] text-foreground-500">{t('products.subtitle')}</p>
          </div>
          <span className="hidden md:inline-flex items-center px-3.5 py-1.5 bg-foreground-900 text-foreground-50 text-[12px] font-medium rounded-full whitespace-nowrap">
            11 références
          </span>
        </div>

        <div className="relative">
          {canScrollLeft && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-3 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-background-50 border border-background-300/60 text-foreground-700 hover:text-foreground-950 hover:border-foreground-300 transition-all duration-200"
            >
              <i className="ri-arrow-left-s-line text-lg"></i>
            </button>
          )}
          {canScrollRight && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-3 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-background-50 border border-background-300/60 text-foreground-700 hover:text-foreground-950 hover:border-foreground-300 transition-all duration-200"
            >
              <i className="ri-arrow-right-s-line text-lg"></i>
            </button>
          )}

          <div
            ref={scrollRef}
            onScroll={checkScroll}
            className="flex gap-5 overflow-x-auto scrollbar-hide pb-2 -mx-1 px-1"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {featuredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="flex-shrink-0 w-[280px] md:w-[300px] bg-background-50 rounded-2xl overflow-hidden group hover:scale-[1.02] transition-transform duration-400"
                style={{ scrollSnapAlign: 'start', animationDelay: `${idx * 120}ms` }}
              >
                <div className="relative h-[280px] md:h-[300px] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center px-2.5 py-1 bg-background-50/80 backdrop-blur-sm text-foreground-800 text-[11px] font-medium rounded-full whitespace-nowrap">
                      {t(`products.${product.category}`)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[12px] text-foreground-400 uppercase tracking-wider mb-1">
                    {t(`products.${product.category}`)}
                  </p>
                  <h3 className="text-[16px] font-heading font-semibold text-foreground-950 leading-snug mb-1.5">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-foreground-500 leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>
                  <span className="inline-flex items-center text-[14px] font-semibold text-foreground-900 whitespace-nowrap">
                    {t('products.onQuote')}
                    <i className="ri-arrow-right-up-line ml-1.5 text-sm text-accent-500"></i>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/products"
            className="inline-flex items-center text-[14px] font-medium text-foreground-700 hover:text-foreground-950 transition-colors duration-200 whitespace-nowrap"
          >
            {t('products.viewAll')}
            <i className="ri-arrow-right-line ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;