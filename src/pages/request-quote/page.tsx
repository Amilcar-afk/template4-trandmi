import { useState } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const steps = [
  { num: '1', label: 'Coordonnées' },
  { num: '2', label: 'Profil' },
  { num: '3', label: 'Volume estimé' },
  { num: '4', label: 'Produits' },
  { num: '5', label: 'Validation' },
];

export default function RequestQuote() {
  const { ref: heroRef, isVisible: heroVisible } = useScrollReveal();
  const [formData, setFormData] = useState({
    company: '',
    country: '',
    role: '',
    productInterest: '',
    volume: '',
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
      setStatusMsg('Votre demande a bien été envoyée.');
      return;
    }

    setStatus('loading');
    try {
      const payload = new FormData(form);
      const res = await fetch('https://readdy.ai/api/form/d960pirjjt5fme3c53kg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(payload as unknown as Record<string, string>).toString(),
      });
      const text = await res.text();
      let parsed: any = {};
      try { parsed = JSON.parse(text); } catch { /* parsing failed */ }

      if (res.ok && parsed?.code === 'OK') {
        setStatus('success');
        setStatusMsg(parsed?.meta?.message || 'Votre demande de devis a été envoyée avec succès.');
        setFormData({ company: '', country: '', role: '', productInterest: '', volume: '', message: '' });
      } else {
        throw new Error(parsed?.meta?.message || parsed?.message || 'Une erreur est survenue.');
      }
    } catch (err: any) {
      setStatus('error');
      setStatusMsg(err.message);
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-background-950">
      <Navbar />

      <section ref={heroRef} className="pt-[120px] pb-12 md:pb-20 flex flex-col items-center text-center px-4 md:px-6">
        <div className={`transition-all duration-700 ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-[13px] text-foreground-300 uppercase tracking-[0.2em] font-medium">Devis</span>
          <h1 className="mt-6 text-[38px] md:text-[56px] lg:text-[68px] font-serif-display font-medium text-foreground-50 leading-[1.12] max-w-[700px]">
            Demande de<br />
            devis<br />
            professionnel
          </h1>
          <p className="mt-8 text-[16px] text-foreground-300 leading-relaxed max-w-[480px] mx-auto">
            Notre équipe commerciale Europe vous répond sous 48 heures ouvrées avec une proposition adaptée à votre structure.
          </p>
        </div>
      </section>

      <section className="pb-12 md:pb-20 px-4 md:px-6 lg:px-10">
        <div className="w-full max-w-[1280px] mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-14">
            {steps.map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-4 rounded-xl bg-foreground-900/40 border border-foreground-800/30"
              >
                <span className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary-800/60 text-secondary-300 text-[13px] font-semibold flex-shrink-0">
                  {step.num}
                </span>
                <span className="text-[13px] text-foreground-200 font-medium whitespace-nowrap">{step.label}</span>
              </div>
            ))}
          </div>

          <div className="max-w-[680px] mx-auto">
            {status === 'success' ? (
              <div className="text-center py-16 px-6 rounded-2xl bg-foreground-900/40 border border-secondary-800/40">
                <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-secondary-800/40 mb-5">
                  <i className="ri-check-line text-secondary-300 text-2xl"></i>
                </div>
                <h3 className="text-[20px] font-heading font-semibold text-foreground-50 mb-2">Demande envoyée</h3>
                <p className="text-[14px] text-foreground-300">{statusMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-readdy-form="" className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[13px] font-medium text-foreground-200 mb-2">Société / Institut *</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 placeholder:text-foreground-500 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                      placeholder="Nom de votre structure"
                    />
                  </div>
                  <div>
                    <label className="block text-[13px] font-medium text-foreground-200 mb-2">Pays *</label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 outline-none focus:border-secondary-500/60 transition-colors duration-200 appearance-none"
                    >
                      <option value="">Sélectionnez un pays</option>
                      <option value="France">France</option>
                      <option value="Germany">Germany</option>
                      <option value="Italy">Italy</option>
                      <option value="Belgium">Belgium</option>
                      <option value="Other">Autre pays</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-foreground-200 mb-2">Profil professionnel *</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    required
                    className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 outline-none focus:border-secondary-500/60 transition-colors duration-200 appearance-none"
                  >
                    <option value="">Sélectionnez votre profil</option>
                    <option value="institute">Institut / Spa</option>
                    <option value="clinic">Clinique dermatologique</option>
                    <option value="distributor">Distributeur professionnel</option>
                    <option value="other">Autre professionnel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-foreground-200 mb-2">Produits ou gammes concernés</label>
                  <input
                    type="text"
                    name="productInterest"
                    value={formData.productInterest}
                    onChange={handleChange}
                    className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 placeholder:text-foreground-500 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                    placeholder="Ex : Gamme Hydratation, Skincare Pro..."
                  />
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-foreground-200 mb-2">Volume annuel estimé</label>
                  <select
                    name="volume"
                    value={formData.volume}
                    onChange={handleChange}
                    className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 outline-none focus:border-secondary-500/60 transition-colors duration-200 appearance-none"
                  >
                    <option value="">Sélectionnez une tranche</option>
                    <option value="< 100">&lt; 100 unités / an</option>
                    <option value="100-500">100 - 500 unités / an</option>
                    <option value="500-2000">500 - 2 000 unités / an</option>
                    <option value="2000+">&gt; 2 000 unités / an</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-foreground-200 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    maxLength={500}
                    className="w-full bg-foreground-900/40 border border-foreground-800/40 rounded-lg px-4 py-3 text-[14px] text-foreground-100 placeholder:text-foreground-500 outline-none focus:border-secondary-500/60 transition-colors duration-200 resize-none"
                    placeholder="Décrivez votre projet, vos besoins spécifiques..."
                  ></textarea>
                  <p className="text-[11px] text-foreground-500 mt-1">{formData.message.length}/500</p>
                </div>

                <input type="text" name="company_alt" tabIndex={-1} autoComplete="off" aria-hidden="true" readOnly className="absolute opacity-0 pointer-events-none" />

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full py-3.5 bg-foreground-50 text-foreground-950 text-[15px] font-medium rounded-lg hover:bg-foreground-100 transition-all duration-300 disabled:opacity-60 whitespace-nowrap"
                >
                  {status === 'loading' ? (
                    <span className="flex items-center justify-center gap-2">
                      <i className="ri-loader-4-line animate-spin"></i> Envoi en cours...
                    </span>
                  ) : (
                    'Envoyer la demande de devis'
                  )}
                </button>

                {status === 'error' && (
                  <p className="text-center text-[13px] text-red-400">{statusMsg}</p>
                )}
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}