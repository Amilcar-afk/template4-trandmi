import { useState } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Link } from 'react-router-dom';

export default function Contact() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const honeypot = (form.querySelector('[name="company_alt"]') as HTMLInputElement)?.value?.trim();
    if (honeypot) {
      setStatus('success');
      setStatusMsg('Votre message a bien été envoyé.');
      return;
    }

    setStatus('loading');
    try {
      const payload = new FormData(form);
      const res = await fetch('https://readdy.ai/api/form/d960pirjjt5fme3c53l0', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(payload as unknown as Record<string, string>).toString(),
      });
      const text = await res.text();
      let parsed: any = {};
      try { parsed = JSON.parse(text); } catch { /* parsing failed */ }

      if (res.ok && parsed?.code === 'OK') {
        setStatus('success');
        setStatusMsg(parsed?.meta?.message || 'Votre message a été envoyé avec succès.');
        setFormData({ name: '', email: '', company: '', subject: '', message: '' });
      } else {
        throw new Error(parsed?.meta?.message || parsed?.message || 'Une erreur est survenue.');
      }
    } catch (err: any) {
      setStatus('error');
      setStatusMsg(err.message);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-background-50">
      <Navbar />

      <section ref={heroRef} className="pt-[120px] pb-12 md:pb-20 flex flex-col items-center text-center px-4 md:px-6">
        <div className={`max-w-[680px] transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h1 className="text-[36px] md:text-[48px] font-heading font-bold text-foreground-950 leading-tight">
            Contactez<br />
            l'équipe Trandmi
          </h1>
          <p className="mt-5 text-[16px] text-foreground-500 leading-relaxed max-w-[460px] mx-auto">
            Notre équipe commerciale Europe répond sous 48 heures ouvrées.
          </p>
        </div>
      </section>

      <section className="px-4 md:px-6 lg:px-10 pb-16 md:pb-24">
        <div className="w-full max-w-[640px] mx-auto">
          {status === 'success' ? (
            <div className="text-center py-14 px-6 rounded-2xl bg-background-100 border border-secondary-200/60">
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-secondary-100 mb-5">
                <i className="ri-check-line text-secondary-600 text-2xl"></i>
              </div>
              <h3 className="text-[20px] font-heading font-semibold text-foreground-950 mb-2">Message envoyé</h3>
              <p className="text-[14px] text-foreground-500">{statusMsg}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} data-readdy-form="" className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-[13px] font-medium text-foreground-700 mb-2">Nom complet *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-background-50 border border-background-300/60 rounded-lg px-4 py-3 text-[14px] text-foreground-900 placeholder:text-foreground-400 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium text-foreground-700 mb-2">Email professionnel *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-background-50 border border-background-300/60 rounded-lg px-4 py-3 text-[14px] text-foreground-900 placeholder:text-foreground-400 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                    placeholder="vous@institut.fr"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-foreground-700 mb-2">Société / Institut</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  className="w-full bg-background-50 border border-background-300/60 rounded-lg px-4 py-3 text-[14px] text-foreground-900 placeholder:text-foreground-400 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                  placeholder="Nom de votre structure"
                />
              </div>

              <div>
                <label className="block text-[13px] font-medium text-foreground-700 mb-2">Sujet *</label>
                <select
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full bg-background-50 border border-background-300/60 rounded-lg px-4 py-3 text-[14px] text-foreground-900 outline-none focus:border-secondary-500/60 transition-colors duration-200 appearance-none"
                >
                  <option value="">Sélectionnez un sujet</option>
                  <option value="quote">Demande de devis</option>
                  <option value="distribution">Devenir distributeur</option>
                  <option value="product">Information produit</option>
                  <option value="partnership">Partenariat</option>
                  <option value="other">Autre</option>
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-foreground-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  maxLength={500}
                  className="w-full bg-background-50 border border-background-300/60 rounded-lg px-4 py-3 text-[14px] text-foreground-900 placeholder:text-foreground-400 outline-none focus:border-secondary-500/60 transition-colors duration-200 resize-none"
                  placeholder="Votre message..."
                ></textarea>
                <p className="text-[11px] text-foreground-400 mt-1">{formData.message.length}/500</p>
              </div>

              <input type="text" name="company_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly className="absolute opacity-0 pointer-events-none" />

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3.5 bg-primary-500 text-background-50 text-[15px] font-medium rounded-lg hover:bg-primary-600 transition-all duration-300 disabled:opacity-60 whitespace-nowrap"
              >
                {status === 'loading' ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="ri-loader-4-line animate-spin"></i> Envoi en cours...
                  </span>
                ) : (
                  'Envoyer le message'
                )}
              </button>

              {status === 'error' && (
                <p className="text-center text-[13px] text-red-500">{statusMsg}</p>
              )}
            </form>
          )}

          <div className="mt-10 pt-8 border-t border-background-200 text-center">
            <p className="text-[13px] text-foreground-400 mb-3">
              Vous êtes un particulier intéressé par nos produits ?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-[13px] font-medium text-secondary-600 hover:text-secondary-700 transition-colors duration-200 whitespace-nowrap"
            >
              Contactez-nous — nous traitons les demandes individuelles au cas par cas
              <i className="ri-arrow-right-line ml-1.5"></i>
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 md:px-6 lg:px-10 pb-16 md:pb-24">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="rounded-3xl overflow-hidden h-[340px] md:h-[440px]">
            <img
              src="https://readdy.ai/api/search-image?query=Minimalist%20modern%20Korean%20cosmetic%20laboratory%20with%20white%20and%20soft%20blue%20aesthetic%2C%20clean%20sterile%20environment%2C%20glass%20equipment%2C%20soft%20natural%20lighting%2C%20editorial%20photography%2C%20premium%20clinical%20atmosphere%2C%20no%20people&width=1920&height=900&seq=trandmi-contact-lab&orientation=landscape"
              alt="Trandmi Laboratory"
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}