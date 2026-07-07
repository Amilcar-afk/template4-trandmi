import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Link } from 'react-router-dom';

const territories = [
  { country: 'France', flag: '🇫🇷', region: 'Métropole & DOM-TOM' },
  { country: 'Germany', flag: '🇩🇪', region: 'Bundesweit' },
  { country: 'Italy', flag: '🇮🇹', region: 'Nazionale' },
  { country: 'Belgium', flag: '🇧🇪', region: 'National / Nationaal' },
];

const values = [
  {
    icon: 'ri-shield-star-line',
    title: 'Sélectivité',
    desc: 'Un réseau de distribution limité à quatre territoires européens, avec des partenaires rigoureusement sélectionnés pour leur expertise en dermo-cosmétique.'
  },
  {
    icon: 'ri-stack-line',
    title: 'Volume professionnel',
    desc: 'Nous travaillons exclusivement avec des distributeurs professionnels capables de volumes significatifs et d\'un engagement sur la durée.'
  },
  {
    icon: 'ri-hand-heart-line',
    title: 'Partenariat durable',
    desc: 'Chaque relation de distribution est pensée comme un partenariat stratégique à long terme, avec support formation, marketing et logistique.'
  },
];

export default function Distribution() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: valuesRef, isVisible: valuesVisible } = useScrollReveal();
  const { ref: mapRef, isVisible: mapVisible } = useScrollReveal();

  return (
    <div className="relative w-full min-h-screen bg-background-50">
      <Navbar />

      <section ref={heroRef} className="relative pt-[64px] min-h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=Stylized%20elegant%20map%20of%20Europe%20in%20deep%20navy%20blue%20monochrome%20with%20subtle%20gold%20dot%20markers%20on%20France%20Germany%20Italy%20and%20Belgium%2C%20minimalist%20cartographic%20design%2C%20dark%20sophisticated%20background%2C%20clean%20modern%20aesthetic&width=1920&height=1200&seq=trandmi-dist-map&orientation=landscape"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-950/60"></div>
        </div>

        <div className={`relative z-10 w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="max-w-[600px]">
            <h1 className="text-[44px] md:text-[64px] lg:text-[80px] font-heading font-bold text-foreground-50 leading-[1.04] lowercase">
              distribution<br />
              <span className="text-accent-500 font-serif-display italic font-medium">sélective</span>
            </h1>
          </div>

          <div className="mt-16 md:mt-24 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-between px-6 py-3.5 bg-foreground-50 text-primary-900 text-[15px] font-medium rounded-full hover:bg-foreground-100 transition-all duration-300 w-fit min-w-[240px] whitespace-nowrap"
            >
              Devenir distributeur
              <span className="w-9 h-9 flex items-center justify-center rounded-full bg-primary-900 ml-3">
                <i className="ri-arrow-right-line text-foreground-50 text-sm"></i>
              </span>
            </Link>

            <p className="text-[15px] md:text-[18px] text-foreground-200 leading-relaxed max-w-[380px]">
              Un réseau limité à quatre territoires.<br />
              Partenariats professionnels uniquement.
            </p>
          </div>
        </div>
      </section>

      <section ref={valuesRef} className="py-20 md:py-28 bg-background-50">
        <div className={`w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 transition-all duration-700 ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-[32px] md:text-[40px] font-heading font-bold text-foreground-950 leading-tight text-center mb-4">
            Une distribution pensée pour l'excellence
          </h2>
          <p className="text-[15px] text-foreground-500 text-center max-w-[520px] mx-auto mb-14">
            Nous ne cherchons pas la couverture maximale, mais la qualité de chaque partenariat.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div
                key={i}
                className="p-6 md:p-8 rounded-2xl bg-background-100 border border-background-200/70 hover:border-accent-300/40 transition-all duration-300"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-accent-100/70 mb-5">
                  <i className={`${v.icon} text-accent-600 text-xl`}></i>
                </div>
                <h3 className="text-[17px] font-heading font-semibold text-foreground-950 mb-3">{v.title}</h3>
                <p className="text-[14px] text-foreground-500 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={mapRef} className="py-20 md:py-28 bg-background-100">
        <div className={`w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 transition-all duration-700 ${mapVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-[32px] md:text-[40px] font-heading font-bold text-foreground-950 leading-tight text-center mb-4">
            Territoires exclusifs
          </h2>
          <p className="text-[15px] text-foreground-500 text-center max-w-[480px] mx-auto mb-12">
            Trandmi est distribué exclusivement dans ces quatre pays européens via un réseau de partenaires professionnels agréés.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {territories.map((t, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-3 p-6 rounded-2xl bg-background-50 border border-background-200/70 hover:border-accent-300/40 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <span className="text-[36px]">{t.flag}</span>
                <h3 className="text-[16px] font-heading font-semibold text-foreground-950">{t.country}</h3>
                <span className="text-[12px] text-foreground-400">{t.region}</span>
              </div>
            ))}
          </div>

          <div className="mt-14 p-6 md:p-8 rounded-2xl bg-accent-50/40 border border-accent-200/40 text-center max-w-[640px] mx-auto">
            <p className="text-[14px] text-foreground-600 leading-relaxed">
              Vous êtes un institut, une clinique ou un professionnel de la dermo-cosmétique dans l'un de ces territoires ?{' '}
              <Link to="/request-quote" className="text-accent-700 font-semibold hover:underline whitespace-nowrap">
                Contactez-nous pour une demande de devis personnalisée →
              </Link>
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}