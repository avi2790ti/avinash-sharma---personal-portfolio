import React, { useState, useEffect, useRef } from 'react';
import { MenuIcon, CloseIcon } from './Icons';
import { useAuth } from './AuthContext';

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const { showLoginModal } = useAuth();
  const logoClickCount = useRef(0);
  const lastLogoClick = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map(link => document.getElementById(link.href.substring(1))).filter(Boolean);
      const scrollPosition = window.scrollY + 100; // Offset for header height

      let currentSection = 'home';
      for (const section of sections) {
        if (section && section.offsetTop <= scrollPosition && section.offsetTop + section.offsetHeight > scrollPosition) {
          currentSection = section.id;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Set initial active section

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  
  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offset = 80;
      const elementPosition = (targetElement as HTMLElement).offsetTop;
      const offsetPosition = elementPosition - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false); // Close mobile menu on click
  };
  
  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const now = Date.now();

    // If last click was > 1s ago, reset count
    if (now - lastLogoClick.current > 1000) { 
      logoClickCount.current = 1;
    } else {
      logoClickCount.current++;
    }

    lastLogoClick.current = now;

    if (logoClickCount.current >= 4) {
      e.preventDefault();
      showLoginModal();
      logoClickCount.current = 0; // Reset after opening
    } else {
      handleNavClick(e, '#home');
    }
  };

  const NavLinkItems = ({ isMobile }: { isMobile?: boolean }) => (
    <>
      {navLinks.map(link => (
        <li key={link.href}>
          <a 
            href={link.href} 
            onClick={(e) => handleNavClick(e, link.href)} 
            className={`block transition-colors duration-300 text-sm md:text-base ${isMobile ? 'py-3 text-center text-lg' : 'px-3 py-2 rounded-full'} ${activeSection === link.href.substring(1) ? 'active-nav text-white font-semibold' : 'text-gray-300 hover:text-white'}`}
          >
            {link.label}
          </a>
        </li>
      ))}
    </>
  );

  return (
    <>
      <style>{`
        .logo-text {
            font-weight: 900;
            font-family: 'Orbitron', sans-serif;
            letter-spacing: 0px;
            background: linear-gradient(90deg, #a855f7 0%, #ec4899 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-shadow: 0 0 10px rgba(236, 72, 153, 0.4);
        }
        
        .active-nav {
            background: linear-gradient(90deg, #6366f1 0%, #ec4899 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .header-bg {
            background-color: rgba(2, 4, 18, 0.5); /* Corresponds to bg-[#020412] with opacity */
        }
      `}</style>
      <header 
        id="header" 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isMenuOpen ? 'py-4 header-bg backdrop-blur-lg shadow-lg shadow-black/20' : 'py-6'}`}
      >
          <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
              <a href="#home" onClick={handleLogoClick} className="logo-text text-2xl font-bold cursor-pointer">AS</a>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex border border-gray-700/50 rounded-full px-4 py-1">
                  <ul className="flex items-center space-x-4">
                      <NavLinkItems />
                  </ul>
              </nav>

              {/* Mobile Menu Button */}
              <div className="md:hidden">
                <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-200 hover:text-white transition-colors" aria-label="Toggle menu">
                  {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                </button>
              </div>
          </div>

          {/* Mobile Navigation Menu */}
          <div className={`transition-all duration-300 ease-in-out md:hidden overflow-hidden ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
            <nav className="pt-4">
              <ul className="flex flex-col items-center space-y-2">
                <NavLinkItems isMobile />
              </ul>
            </nav>
          </div>
      </header>
    </>
  );
};

export default Header;