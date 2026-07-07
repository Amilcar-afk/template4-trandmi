import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = useState('');

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('website_alt', '');

      const res = await fetch('https://readdy.ai/api/form/d960pirjjt5fme3c53lg', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      const text = await res.text();
      let parsed: any = {};
      try { parsed = JSON.parse(text); } catch { /* parsing failed, use default */ }
      const serverMsg = parsed?.meta?.message || parsed?.message || '';

      if (res.ok && parsed?.code === 'OK') {
        setStatus('success');
        setStatusMsg(serverMsg || t('footer.newsletterSuccess'));
        setEmail('');
      } else {
        throw new Error(serverMsg || 'Erreur');
      }
    } catch (err: any) {
      setStatus('error');
      setStatusMsg(err.message || 'Erreur');
    }
  };

  return (
    <footer className="bg-primary-900 text-foreground-100">
      <div className="w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block">
              <span className="text-xl font-heading font-semibold text-foreground-50 tracking-tight">
                {t('nav.brand')}
              </span>
            </Link>
            <p className="mt-4 text-[14px] text-foreground-300 leading-relaxed max-w-[340px]">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-foreground-100 uppercase tracking-wider mb-4">{t('footer.navProducts')}</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/products" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navProducts1')}</Link>
              <Link to="/products" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navProducts2')}</Link>
              <Link to="/products" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navProducts3')}</Link>
              <Link to="/professional" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navProducts4')}</Link>
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-foreground-100 uppercase tracking-wider mb-4">{t('footer.navCompany')}</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/laboratory" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navCompany1')}</Link>
              <Link to="/distribution" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navCompany2')}</Link>
              <span className="text-[13px] text-foreground-300 whitespace-nowrap">{t('footer.navCompany3')}</span>
              <span className="text-[13px] text-foreground-300 whitespace-nowrap">{t('footer.navCompany4')}</span>
            </div>
          </div>

          <div>
            <h4 className="text-[13px] font-semibold text-foreground-100 uppercase tracking-wider mb-4">{t('footer.navPro')}</h4>
            <div className="flex flex-col gap-2.5">
              <Link to="/professional" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navPro1')}</Link>
              <Link to="/request-quote" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navPro2')}</Link>
              <Link to="/professional" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navPro3')}</Link>
              <Link to="/contact" className="text-[13px] text-foreground-300 hover:text-foreground-100 transition-colors duration-200 whitespace-nowrap">{t('footer.navPro4')}</Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-foreground-800/40">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Minimalist%20Korean%20skincare%20laboratory%20interior%20with%20white%20and%20light%20wood%20surfaces%2C%20clean%20clinical%20environment%2C%20soft%20natural%20light%2C%20sterile%20modern%20lab%20equipment%2C%20editorial%20photography%2C%20professional%20atmosphere&width=480&height=280&seq=trandmi-footer-lab&orientation=landscape"
                alt="Trandmi Laboratory"
                className="w-full h-[160px] object-cover rounded-2xl"
              />
            </div>

            <div className="text-center">
              <p className="text-2xl md:text-[28px] font-serif-display font-medium text-foreground-50 leading-relaxed">
                {t('footer.tagline1')}<br />
                {t('footer.tagline2')}<br />
                {t('footer.tagline3')}
              </p>
            </div>

            <div>
              <p className="text-[13px] text-foreground-300 mb-3 leading-relaxed">{t('footer.newsletter')}</p>
              <form onSubmit={handleNewsletter} data-readdy-form="" className="flex gap-2">
                <input
                  type="email"
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t('footer.newsletterPlaceholder')}
                  required
                  className="flex-1 bg-foreground-800/30 border border-foreground-700/40 rounded-lg px-3.5 py-2.5 text-[13px] text-foreground-100 placeholder:text-foreground-400 outline-none focus:border-secondary-500/60 transition-colors duration-200"
                />
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="inline-flex items-center justify-center px-4 py-2.5 bg-secondary-500 text-background-50 rounded-lg hover:bg-secondary-600 transition-colors duration-200 disabled:opacity-60 whitespace-nowrap"
                >
                  {status === 'loading' ? (
                    <i className="ri-loader-4-line animate-spin text-sm"></i>
                  ) : (
                    <i className="ri-arrow-right-line text-sm"></i>
                  )}
                </button>
              </form>
              {status === 'success' && (
                <p className="text-[12px] text-secondary-300 mt-2">{statusMsg || 'Merci !'}</p>
              )}
              {status === 'error' && (
                <p className="text-[12px] text-red-400 mt-2">{statusMsg}</p>
              )}
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-foreground-800/40 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-[12px] text-foreground-400 whitespace-nowrap">
              {t('footer.copyright')} &mdash; {t('footer.rights')}
            </p>
            <div className="flex items-center gap-5">
              <a href="#" className="text-foreground-400 hover:text-foreground-100 transition-colors duration-200" aria-label="LinkedIn">
                <i className="ri-linkedin-fill text-lg"></i>
              </a>
              <a href="#" className="text-foreground-400 hover:text-foreground-100 transition-colors duration-200" aria-label="Instagram">
                <i className="ri-instagram-line text-lg"></i>
              </a>
              <a href="#" className="text-foreground-400 hover:text-foreground-100 transition-colors duration-200" aria-label="X">
                <i className="ri-twitter-x-line text-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;