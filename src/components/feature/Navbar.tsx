import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'it', label: 'IT' },
  { code: 'de', label: 'DE' },
];

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setLangOpen(false);
  }, [location]);

  const switchLanguage = (code: string) => {
    i18n.changeLanguage(code);
    setLangOpen(false);
  };

  const currentLang = languages.find(l => l.code === i18n.language) || languages[0];

  const navLinks = [
    { to: '/products', label: t('nav.products') },
    { to: '/laboratory', label: t('nav.laboratory') },
    { to: '/distribution', label: t('nav.distribution') },
    { to: '/professional', label: t('nav.professional') },
    { to: '/contact', label: t('nav.contact') },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? 'bg-background-50/95 backdrop-blur-md border-b border-background-300/40'
          : 'bg-transparent'
      }`}
    >
      <nav className="w-full px-4 md:px-6 lg:px-10">
        <div className="flex items-center justify-between h-[64px]">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-lg font-heading font-semibold tracking-tight text-foreground-950">
              {t('nav.brand')}
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[14px] font-medium text-foreground-600 hover:text-foreground-950 transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <div className="relative" ref={langRef}>
              <button
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center gap-1.5 text-[12px] font-medium text-foreground-500 hover:text-foreground-800 transition-colors duration-200 px-2 py-1.5 rounded-md hover:bg-background-200/70 whitespace-nowrap"
              >
                {currentLang.label}
                <i className={`ri-arrow-down-s-line text-[14px] transition-transform duration-200 ${langOpen ? 'rotate-180' : ''}`}></i>
              </button>
              {langOpen && (
                <div className="absolute top-full right-0 mt-1 bg-background-50 border border-background-300/60 rounded-lg py-1.5 w-[110px] z-50">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => switchLanguage(lang.code)}
                      className={`w-full text-left px-3.5 py-2 text-[13px] transition-colors duration-150 whitespace-nowrap ${
                        i18n.language === lang.code
                          ? 'text-foreground-950 font-medium bg-background-200/70'
                          : 'text-foreground-500 hover:text-foreground-800 hover:bg-background-100'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/request-quote"
              className="inline-flex items-center px-5 py-2.5 bg-primary-500 text-background-50 text-[13px] font-medium rounded-lg hover:bg-primary-600 transition-colors duration-200 whitespace-nowrap"
            >
              {t('nav.requestQuote')}
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center text-foreground-800"
            aria-label="Menu"
          >
            <i className={`text-xl ${mobileOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-background-50 border-t border-background-300/40 animate-fade-in">
          <div className="px-4 py-4 flex flex-col gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[15px] font-medium text-foreground-700 hover:text-foreground-950 py-3 px-2 rounded-lg hover:bg-background-100 transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 mt-3 pt-3 border-t border-background-200">
              {languages.map(lang => (
                <button
                  key={lang.code}
                  onClick={() => switchLanguage(lang.code)}
                  className={`px-3 py-1.5 text-[12px] font-medium rounded-md transition-colors duration-150 whitespace-nowrap ${
                    i18n.language === lang.code
                      ? 'bg-primary-500 text-background-50'
                      : 'text-foreground-500 bg-background-100 hover:bg-background-200'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <Link
              to="/request-quote"
              className="inline-flex items-center justify-center px-5 py-3 mt-2 bg-primary-500 text-background-50 text-[14px] font-medium rounded-lg hover:bg-primary-600 transition-colors duration-200 whitespace-nowrap"
            >
              {t('nav.requestQuote')}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;