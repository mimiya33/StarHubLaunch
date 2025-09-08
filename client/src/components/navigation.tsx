import { useState } from "react";
import { Menu, X, Instagram, Twitter, Youtube, Grid3x3 } from "lucide-react";

interface NavigationProps {
  onContactClick: () => void;
}

export default function Navigation({ onContactClick }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <nav 
      className="relative z-50 px-8 py-6"
      data-testid="navigation"
    >
      <div className="flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center space-x-3" data-testid="logo">
          <Grid3x3 className="text-muted-foreground w-6 h-6" />
          <span className="text-xl font-semibold text-foreground">hub</span>
        </div>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => scrollToSection('home')}
            className="text-muted-foreground hover:text-foreground transition-colors"
            data-testid="nav-home"
          >
            Home
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            Solutions
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            Services
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            Our Approach
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            About
          </button>
          <button 
            onClick={onContactClick}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            Contact
          </button>
        </div>
        
        {/* Social Icons */}
        <div className="hidden md:flex items-center space-x-4">
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Instagram className="w-5 h-5" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Twitter className="w-5 h-5" />
          </button>
          <button className="text-muted-foreground hover:text-foreground transition-colors">
            <Youtube className="w-5 h-5" />
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground"
          data-testid="button-mobile-menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border mt-4">
          <div className="px-4 py-4 space-y-4">
            <button 
              onClick={() => scrollToSection('home')}
              className="block text-muted-foreground hover:text-foreground transition-colors"
              data-testid="mobile-nav-home"
            >
              Home
            </button>
            <button className="block text-muted-foreground hover:text-foreground transition-colors">
              Solutions
            </button>
            <button className="block text-muted-foreground hover:text-foreground transition-colors">
              Services
            </button>
            <button className="block text-muted-foreground hover:text-foreground transition-colors">
              Our Approach
            </button>
            <button className="block text-muted-foreground hover:text-foreground transition-colors">
              About
            </button>
            <button 
              onClick={onContactClick}
              className="block text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}