import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useTranslation } from 'react-i18next';
import { allProducts, proProducts } from '@/mocks/products';
import { Link } from 'react-router-dom';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const categories = ['categoryHydration', 'categoryAntiAging', 'categoryBrightening', 'categoryRepair'] as const;

export default function Products() {
  const { t } = useTranslation();
  const { ref: catRef, isVisible: catVisible } = useScrollReveal();
  const { ref: proRef, isVisible: proVisible } = useScrollReveal();

  return (
    <div className="relative w-full min-h-screen bg-background-50">
      <Navbar />

      <section className="pt-[120px] pb-20 md:pb-28">
        <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14">
            <div>
              <h1 className="text-[36px] md:text-[48px] font-heading font-bold text-foreground-950 leading-tight">
                {t('products.title')}
              </h1>
              <p className="mt-2 text-[15px] text-foreground-500">{t('products.subtitle')}</p>
            </div>
            <span className="mt-3 md:mt-0 inline-flex items-center px-3.5 py-1.5 bg-foreground-900 text-foreground-50 text-[12px] font-medium rounded-full whitespace-nowrap">
              11 références
            </span>
          </div>

          <div ref={catRef} className={`transition-all duration-700 ${catVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {allProducts.map((product, idx) => (
                <div
                  key={product.id}
                  className="group bg-background-50 rounded-2xl overflow-hidden border border-background-200/70 hover:border-background-300/60 transition-all duration-300"
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="relative h-[260px] overflow-hidden">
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
                  <div className="p-4">
                    <p className="text-[11px] text-foreground-400 uppercase tracking-wider mb-1">
                      {t(`products.${product.category}`)}
                    </p>
                    <h3 className="text-[15px] font-heading font-semibold text-foreground-950 leading-snug mb-1">
                      {product.name}
                    </h3>
                    <p className="text-[13px] text-foreground-500 leading-relaxed line-clamp-2 mb-3">
                      {product.description}
                    </p>
                    <span className="inline-flex items-center text-[13px] font-semibold text-foreground-900 whitespace-nowrap">
                      {t('products.onQuote')}
                      <i className="ri-arrow-right-up-line ml-1.5 text-xs text-accent-500"></i>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background-100 py-20 md:py-28">
        <div ref={proRef} className={`w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 transition-all duration-700 ${proVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="text-[32px] md:text-[40px] font-heading font-bold text-foreground-950 leading-tight">
                {t('products.proTitle')}
                <span className="text-accent-500 font-serif-display italic font-medium"> Pro</span>
              </h2>
              <p className="mt-2 text-[15px] text-foreground-500 max-w-[520px]">
                {t('products.proSubtitle')}
              </p>
            </div>
            <span className="mt-3 md:mt-0 inline-flex items-center px-3.5 py-1.5 bg-foreground-900 text-foreground-50 text-[12px] font-medium rounded-full whitespace-nowrap">
              {t('products.proBadge')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {proProducts.map((product, idx) => (
              <div
                key={product.id}
                className="group bg-background-50 rounded-2xl overflow-hidden border border-accent-200/40 hover:border-accent-300/60 transition-all duration-300"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                <div className="relative h-[260px] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-600"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center px-2.5 py-1 bg-accent-500/90 text-background-50 text-[10px] font-semibold rounded-full uppercase tracking-wider whitespace-nowrap">
                      {t('products.proLabel')}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-[15px] font-heading font-semibold text-foreground-950 leading-snug mb-1">
                    {product.name}
                  </h3>
                  <p className="text-[13px] text-foreground-500 leading-relaxed line-clamp-2 mb-3">
                    {product.description}
                  </p>
                  <span className="inline-flex items-center text-[13px] font-semibold text-accent-600 whitespace-nowrap">
                    {t('products.onQuote')}
                    <i className="ri-arrow-right-up-line ml-1.5 text-xs"></i>
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-secondary-50/50 border border-secondary-100/60 rounded-xl">
            <p className="text-[13px] text-foreground-500 text-center">
              Disponible exclusivement via notre réseau de distribution professionnelle.{' '}
              <Link to="/request-quote" className="text-secondary-700 font-medium hover:underline whitespace-nowrap">
                Contactez-nous pour un accès →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}