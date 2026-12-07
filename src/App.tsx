import { useState, useEffect, lazy, Suspense } from 'react';
import LandingPage from './landingpage/landingpage';
import Projects from './landingpage/subtab/projects';
import About from './landingpage/subtab/about';
import Contact from './landingpage/subtab/contact';
import ExperienceSubtab from './landingpage/subtab/experience';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import { SITE } from './config/site';
import './App.css';
import logo from './assets/bars/r.svg';

// Admin (and its PDF libraries) only loads when someone opens #admin
const AdminPage = lazy(() => import('./admin/AdminPage'));

const navLinks = [
  { href: '#projects', view: 'projects', label: 'Projects' },
  { href: '#about', view: 'about', label: 'About' },
  { href: '#experience', view: 'experience', label: 'Experience' },
];

const socialLinks = [
  { label: 'GitHub', href: SITE.github },
  { label: 'LinkedIn', href: SITE.linkedin },
  { label: 'Instagram', href: SITE.instagram },
];

function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);

  // The header gets a hairline once the page scrolls under it
  useEffect(() => {
    // React skips re-rendering when the boolean doesn't change, so no throttling is needed
    const handleScroll = () => setScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      let hash = window.location.hash.slice(1) || 'home';
      if (hash === 'contact') hash = 'contacts';
      setCurrentView(hash);
      // Close the menu when navigating
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };

    // Set initial view
    handleHashChange();

    // Listen for hash changes
    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Close the menu with Escape (keyboard users)
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <div className="min-h-svh flex flex-col bg-ground text-paper text-[17px] leading-normal overflow-x-clip">
      <header
        className={`sticky top-0 bg-ground border-b ${scrolled || menuOpen ? 'border-line' : 'border-transparent'} ${
          menuOpen ? 'z-[56]' : 'z-40'
        }`}
      >
        <div className="wrap flex items-center justify-between gap-6 py-3 md:py-0 md:h-[calc(var(--header)-1px)]">
          <a href="#home" aria-label="Rhenel Sajol, home" className="block py-2 pr-2">
            <img src={logo} alt="" width={30} height={30} className="block h-[30px] w-auto" draggable={false} />
          </a>

          <nav aria-label="Main" className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = currentView === link.view;
              return (
                <a
                  key={link.view}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className="nav-link relative py-2.5"
                >
                  {link.label}
                  {isActive && <span aria-hidden className="absolute inset-x-0 bottom-1 h-[5px] rounded-full bg-bar-3" />}
                </a>
              );
            })}
            <a href="#contacts" aria-current={currentView === 'contacts' ? 'page' : undefined} className="link py-2.5">
              Let’s talk
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden -mr-2.5 p-2.5 cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" viewBox="0 0 28 28" aria-hidden>
              <path d={menuOpen ? 'M7 7l14 14M21 7L7 21' : 'M4 7h20M4 14h12M4 21h16'} />
            </svg>
          </button>
        </div>
      </header>

      {/* Full-screen menu on phones and small tablets */}
      {menuOpen && (
        <div id="mobile-menu" className="md:hidden fixed inset-0 z-[55] pt-[70px] bg-ground overflow-y-auto overscroll-contain">
          <nav aria-label="Main" className="wrap flex flex-col">
            {[{ href: '#home', view: 'home', label: 'Home' }, ...navLinks, { href: '#contacts', view: 'contacts', label: 'Let’s talk' }].map((link) => {
              const isActive = currentView === link.view;
              return (
                <a
                  key={link.view}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex items-center justify-between gap-6 py-4 border-b border-line text-[28px] leading-tight font-semibold"
                >
                  {link.label}
                  {isActive && <span aria-hidden className="w-10 h-[7px] rounded-full bg-bar-3" />}
                </a>
              );
            })}
          </nav>
          <div className="wrap flex flex-wrap gap-x-7 py-6">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="link py-2.5">
                {social.label}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Main content - changes based on route */}
      <main className="flex-1">
        {currentView === 'projects' ? (
          <Projects />
        ) : currentView === 'about' ? (
          <About />
        ) : currentView === 'experience' ? (
          <ExperienceSubtab />
        ) : currentView === 'contacts' ? (
          <Contact />
        ) : currentView === 'admin' ? (
          <div className="text-base">
            <Suspense fallback={<div className="py-24 text-center text-muted">Loading admin…</div>}>
              <AdminPage />
            </Suspense>
          </div>
        ) : (
          <LandingPage />
        )}
      </main>

      <Footer />
      <Chatbot />
    </div>
  );
}

export default App;
