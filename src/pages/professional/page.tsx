import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const resources = [
  { icon: 'ri-file-pdf-2-line', label: 'Brochure PDF' },
  { icon: 'ri-verified-badge-line', label: 'Certifications UE' },
  { icon: 'ri-ship-line', label: 'MOQ & Logistique' },
  { icon: 'ri-user-star-line', label: 'Devenir distributeur' },
  { icon: 'ri-customer-service-2-line', label: 'Support partenaire' },
];

const faqItems = [
  {
    q: "Quelles certifications possèdent les produits Trandmi ?",
    a: "Tous nos produits sont conformes au Règlement Cosmétique Européen (EC 1223/2009). Nos installations de fabrication sont certifiées GMP (Good Manufacturing Practice). Chaque lot fait l'objet d'un dossier d'information produit (DIP) complet, disponible sur demande pour nos partenaires professionnels."
  },
  {
    q: "Quel est le minimum de commande (MOQ) ?",
    a: "Nos MOQ varient selon les gammes et les territoires. Pour la gamme standard, le minimum est généralement de 50 unités par référence. Pour la gamme Skincare Pro, des conditions spécifiques s'appliquent. Contactez notre équipe commerciale pour une proposition adaptée à votre structure."
  },
  {
    q: "Quels sont les délais de livraison ?",
    a: "Les délais standards sont de 7 à 14 jours ouvrés pour l'Europe après validation de la commande. Nous proposons également des options express pour les commandes urgentes. Toutes les expéditions sont assurées et traçables."
  },
  {
    q: "Comment devenir distributeur agréé Trandmi ?",
    a: "Le processus débute par une demande de devis via notre formulaire dédié. Notre équipe évalue chaque candidature selon des critères de compatibilité professionnelle : expertise en dermo-cosmétique, capacité de volume, couverture territoriale. Un entretien et un audit peuvent être requis avant validation."
  },
  {
    q: "Proposez-vous une formation sur les produits ?",
    a: "Oui, nous fournissons un support de formation complet à tous nos partenaires : fiches techniques détaillées, protocoles d'application pour la gamme Pro, et sessions de formation en ligne ou en présentiel selon les besoins. La maîtrise des produits par vos équipes est une priorité."
  },
  {
    q: "Les produits sont-ils testés sur les animaux ?",
    a: "Non. Trandmi est une marque cruelty-free. Aucun de nos produits ni ingrédients n'est testé sur les animaux, conformément à la réglementation européenne qui interdit ces pratiques pour les produits cosmétiques."
  },
];

export default function Professional() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const { ref: resRef, isVisible: resVisible } = useScrollReveal();
  const { ref: faqRef, isVisible: faqVisible } = useScrollReveal();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="relative w-full min-h-screen bg-background-950">
      <Navbar />

      <section ref={heroRef} className="pt-[120px] pb-16 md:pb-24 flex flex-col items-center text-center px-4 md:px-6">
        <div className={`transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[13px] text-foreground-300 uppercase tracking-[0.2em] font-medium">Espace Pro</span>
          <h1 className="mt-6 text-[38px] md:text-[56px] lg:text-[68px] font-serif-display font-medium text-foreground-50 leading-[1.12] max-w-[800px]">
            Documentation<br />
            technique et<br />
            FAQ B2B
          </h1>
          <p className="mt-8 text-[16px] text-foreground-300 leading-relaxed max-w-[520px] mx-auto">
            Accédez aux ressources techniques, téléchargez notre catalogue professionnel et trouvez les réponses 
            à vos questions sur la distribution Trandmi en Europe.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-foreground-50 text-foreground-950 text-[15px] font-medium rounded-lg hover:bg-foreground-100 transition-all duration-300 whitespace-nowrap"
            >
              <i className="ri-download-line mr-2 text-lg"></i>
              Télécharger le catalogue PDF
            </a>
            <a
              href="#faq-section"
              className="inline-flex items-center justify-center px-8 py-3.5 border border-foreground-400/30 text-foreground-300 text-[15px] font-medium rounded-lg hover:border-foreground-300/60 hover:text-foreground-100 transition-all duration-300 whitespace-nowrap"
            >
              Consulter la FAQ
            </a>
          </div>
        </div>
      </section>

      <section ref={resRef} className="pb-16 md:pb-24 px-4 md:px-6 lg:px-10">
        <div className={`w-full max-w-[1280px] mx-auto transition-all duration-700 ${resVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {resources.map((r, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-foreground-900/40 border border-foreground-800/30 hover:border-secondary-600/40 transition-all duration-300 cursor-pointer group"
                style={{ animationDelay: `${i * 100}ms` }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-foreground-800/60 group-hover:bg-secondary-800/40 transition-colors duration-300">
                  <i className={`${r.icon} text-foreground-200 group-hover:text-secondary-300 text-xl transition-colors duration-300`}></i>
                </div>
                <span className="text-[13px] font-medium text-foreground-200 whitespace-nowrap">{r.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section ref={faqRef} id="faq-section" className="bg-foreground-900/30 py-20 md:py-28 px-4 md:px-6 lg:px-10">
        <div className={`w-full max-w-[800px] mx-auto transition-all duration-700 ${faqVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h2 className="text-[28px] md:text-[36px] font-heading font-bold text-foreground-50 text-center mb-12">
            Questions fréquentes — Professionnels
          </h2>

          <div className="space-y-3">
            {faqItems.map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-foreground-900/40 border border-foreground-800/30 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left hover:bg-foreground-800/30 transition-colors duration-200"
                >
                  <span className="text-[14px] md:text-[15px] font-medium text-foreground-100 pr-4">{item.q}</span>
                  <i className={`ri-arrow-down-s-line text-foreground-400 text-lg flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}></i>
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === i ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="px-5 pb-5 text-[14px] text-foreground-300 leading-relaxed">
                    {item.a}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[14px] text-foreground-400 mb-4">
              Vous n'avez pas trouvé votre réponse ?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-[14px] font-medium text-secondary-400 hover:text-secondary-300 transition-colors duration-200 whitespace-nowrap"
            >
              Contactez notre équipe
              <i className="ri-arrow-right-line ml-2"></i>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}