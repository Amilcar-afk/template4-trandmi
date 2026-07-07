import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Link } from 'react-router-dom';

const certs = [
  { icon: 'ri-microscope-line', label: 'R&D Corée' },
  { icon: 'ri-verified-badge-line', label: 'GMP' },
  { icon: 'ri-drop-fill', label: 'Actifs purs' },
  { icon: 'ri-shield-check-line', label: 'Stabilité' },
  { icon: 'ri-global-line', label: 'Certification UE' },
];

export default function Laboratory() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: certsRef, isVisible: certsVisible } = useScrollReveal();
  const { ref: storyRef, isVisible: storyVisible } = useScrollReveal();

  return (
    <div className="relative w-full min-h-screen bg-background-950">
      <Navbar />

      <section ref={heroRef} className="pt-[120px] pb-20 md:pb-28 flex flex-col items-center text-center px-4 md:px-6">
        <div className={`transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[13px] text-foreground-300 uppercase tracking-[0.2em] font-medium">The Lab</span>
          <h1 className="mt-6 text-[38px] md:text-[56px] lg:text-[68px] font-serif-display font-medium text-foreground-50 leading-[1.12] max-w-[800px]">
            Héritage de formulation<br />
            Standards analytiques<br />
            Concentration exigeante
          </h1>
          <p className="mt-8 text-[16px] text-foreground-300 leading-relaxed max-w-[560px] mx-auto">
            Dans nos laboratoires de Séoul, chaque formule naît d'une exigence absolue : concentration en actifs purs, 
            stabilité garantie et tolérance cutanée optimale. Une rigueur scientifique qui définit chaque produit Trandmi.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-foreground-50 text-foreground-950 text-[15px] font-medium rounded-lg hover:bg-foreground-100 transition-all duration-300 whitespace-nowrap"
            >
              Demander un devis
              <i className="ri-arrow-right-line ml-2 text-lg"></i>
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-foreground-400/30 text-foreground-300 text-[15px] font-medium rounded-lg hover:border-foreground-300/60 hover:text-foreground-100 transition-all duration-300 whitespace-nowrap"
            >
              Voir la gamme
            </Link>
          </div>
        </div>
      </section>

      <section ref={certsRef} className="pb-20 md:pb-28 px-4 md:px-6 lg:px-10">
        <div className={`w-full max-w-[1280px] mx-auto transition-all duration-700 ${certsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {certs.map((cert, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-foreground-900/40 border border-foreground-800/30 hover:border-foreground-700/50 transition-all duration-300"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-foreground-800/60">
                  <i className={`${cert.icon} text-foreground-200 text-xl`}></i>
                </div>
                <span className="text-[13px] font-medium text-foreground-200 whitespace-nowrap">{cert.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={storyRef} className="bg-foreground-900/30 py-20 md:py-28 px-4 md:px-6 lg:px-10">
        <div className={`w-full max-w-[1280px] mx-auto transition-all duration-700 ${storyVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-[28px] md:text-[36px] font-heading font-bold text-foreground-50 leading-tight">
                La science coréenne<br />
                au service de la peau
              </h2>
              <div className="mt-8 space-y-5">
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground-100 mb-2">Recherche & Développement</h4>
                  <p className="text-[14px] text-foreground-300 leading-relaxed">
                    Notre centre R&D de Séoul réunit pharmaciens, dermatologues et chimistes dans une démarche 
                    d'innovation continue. Chaque actif est sélectionné pour sa pureté et son efficacité documentée.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground-100 mb-2">Standards de fabrication</h4>
                  <p className="text-[14px] text-foreground-300 leading-relaxed">
                    Nos installations sont certifiées GMP (Good Manufacturing Practice) et respectent les normes 
                    les plus strictes de l'industrie cosmétique. Traçabilité complète de chaque lot produit.
                  </p>
                </div>
                <div>
                  <h4 className="text-[15px] font-semibold text-foreground-100 mb-2">Conformité européenne</h4>
                  <p className="text-[14px] text-foreground-300 leading-relaxed">
                    Tous nos produits sont enregistrés et conformes au Règlement Cosmétique Européen (EC 1223/2009). 
                    Tests de stabilité, de tolérance et d'efficacité réalisés selon les standards UE.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden h-[400px] md:h-[520px]">
              <img
                src="https://readdy.ai/api/search-image?query=Korean%20skincare%20research%20laboratory%20interior%20with%20white%20minimalist%20design%2C%20glass%20beakers%20and%20scientific%20equipment%2C%20clean%20sterile%20environment%20with%20soft%20blue%20lighting%2C%20professional%20scientific%20atmosphere%2C%20editorial%20photography%2C%20no%20people%20visible&width=1200&height=1000&seq=trandmi-lab-detail&orientation=landscape"
                alt="Trandmi Research Laboratory"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}