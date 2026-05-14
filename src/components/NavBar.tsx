import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronUpIcon, MenuIcon, XIcon } from 'lucide-react';
export function NavBar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      // Show navbar after scrolling down
      if (window.scrollY > 100) {
        setIsScrolled(true);
        setIsVisible(true);
      } else {
        setIsScrolled(false);
        // Always show navbar on pages other than home
        setIsVisible(isMobile || location.pathname !== '/' || window.scrollY > 100);
      }
    };
    // Initialize visibility based on current path
    setIsVisible(isMobile || location.pathname !== '/');
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile, location.pathname]);
  // Make navbar visible on all pages except home page (when at the top)
  useEffect(() => {
    setIsVisible(isMobile || location.pathname !== '/');
    setIsMenuOpen(false);
  }, [isMobile, location.pathname]);
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  const navItems = [{
    path: '/',
    label: 'Home'
  }, {
    path: '/scouts',
    label: 'Scouts'
  }, {
    path: '/trees',
    label: 'Trees'
  }, {
    path: '/impact',
    label: 'Impact'
  }, {
    path: '/gallery',
    label: 'Gallery'
  }, {
    path: '/get-involved',
    label: 'Get Involved'
  }];
  const navBackground = isScrolled || isMenuOpen || location.pathname !== '/' ? 'bg-white shadow-md' : 'bg-transparent';
  return <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isVisible ? `opacity-100 translate-y-0 ${navBackground}` : 'opacity-0 -translate-y-full'}`}>
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold">
              <span className="text-green-700">Green</span>{' '}
              <span className="text-purple-700">Scout</span>
            </span>
          </Link>
          <div className="hidden md:flex gap-6">
            {navItems.map(item => <Link key={item.path} to={item.path} className={`text-sm font-medium transition-colors px-2 py-1 rounded-md ${location.pathname === item.path ? 'text-white bg-gradient-to-r from-green-600 to-purple-600' : 'text-gray-600 hover:text-purple-700'}`}>
                {item.label}
              </Link>)}
          </div>
          <button onClick={() => setIsMenuOpen(open => !open)} className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full text-gray-800 transition-colors hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-600 focus:ring-offset-2" aria-label={isMenuOpen ? 'Close menu' : 'Open menu'} aria-expanded={isMenuOpen} aria-controls="mobile-navigation">
            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
        <div id="mobile-navigation" className={`md:hidden overflow-hidden border-t border-green-100 bg-white transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4">
            {navItems.map(item => <Link key={item.path} to={item.path} onClick={() => setIsMenuOpen(false)} className={`rounded-md px-4 py-3 text-base font-medium transition-colors ${location.pathname === item.path ? 'bg-gradient-to-r from-green-600 to-purple-600 text-white shadow-sm' : 'text-gray-700 hover:bg-green-50 hover:text-purple-700'}`}>
                {item.label}
              </Link>)}
          </div>
        </div>
      </nav>
      {isMenuOpen && <button className="fixed inset-0 z-40 cursor-default bg-black/20 md:hidden" aria-label="Close menu" onClick={() => setIsMenuOpen(false)} />}
      <button onClick={scrollToTop} className={`fixed bottom-6 right-6 p-3 rounded-full bg-purple-700 text-white shadow-lg z-40 transition-all duration-300 ${isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} aria-label="Scroll to top">
        <ChevronUpIcon className="w-6 h-6" />
      </button>
    </>;
}
