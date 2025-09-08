import { useState, useEffect } from "react";
import { Rocket, Menu, X } from "lucide-react";

interface NavigationProps {
  onContactClick: () => void;
}

export default function Navigation({ onContactClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 navbar-glass transition-all duration-300 ${
        isScrolled ? 'shadow-lg' : ''
      }`}
      data-testid="navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center space-x-2" data-testid="logo">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Rocket className="text-white text-sm" />
            </div>
            <span className="text-xl font-bold text-white">StartHub</span>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-gray-300 hover:text-white transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="text-gray-300 hover:text-white transition-colors"
              data-testid="nav-features"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('works')}
              className="text-gray-300 hover:text-white transition-colors"
              data-testid="nav-works"
            >
              Works
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="text-gray-300 hover:text-white transition-colors"
              data-testid="nav-testimonials"
            >
              Testimonials
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-white transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          {/* CTA Button */}
          <div className="hidden md:block">
            <button 
              onClick={onContactClick}
              className="bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-lg font-medium transition-all transform hover:scale-105"
              data-testid="button-nav-contact"
            >
              Send Message
            </button>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
            data-testid="button-mobile-menu"
          >
            {isMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur border-t border-border">
          <div className="px-4 py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('home')}
              className="block text-gray-300 hover:text-white transition-colors"
              data-testid="mobile-nav-home"
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="block text-gray-300 hover:text-white transition-colors"
              data-testid="mobile-nav-features"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('works')}
              className="block text-gray-300 hover:text-white transition-colors"
              data-testid="mobile-nav-works"
            >
              Works
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')}
              className="block text-gray-300 hover:text-white transition-colors"
              data-testid="mobile-nav-testimonials"
            >
              Testimonials
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block text-gray-300 hover:text-white transition-colors"
              data-testid="mobile-nav-contact"
            >
              Contact
            </button>
            <button 
              onClick={onContactClick}
              className="w-full bg-accent hover:bg-accent/90 text-white px-6 py-2 rounded-lg font-medium transition-all"
              data-testid="button-mobile-contact"
            >
              Send Message
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
