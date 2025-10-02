import { Gift, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Gift className="text-primary text-2xl mr-3" data-testid="logo-icon" />
            <h1 className="text-xl font-semibold text-gray-900" data-testid="site-title">
              Gift Card Checker
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8" data-testid="desktop-nav">
            <button
              onClick={() => scrollToSection('checker')}
              className="text-primary font-medium hover:text-blue-700 transition-colors"
              data-testid="nav-check-balance"
            >
              Check Balance
            </button>
            <button
              onClick={() => scrollToSection('info')}
              className="text-muted hover:text-gray-900 transition-colors"
              data-testid="nav-information"
            >
              Information
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-muted hover:text-gray-900 transition-colors"
              data-testid="nav-faq"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('security')}
              className="text-muted hover:text-gray-900 transition-colors"
              data-testid="nav-security"
            >
              Security
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            data-testid="mobile-menu-button"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t" data-testid="mobile-nav">
            <div className="space-y-2">
              <button
                onClick={() => scrollToSection('checker')}
                className="block w-full text-left px-4 py-2 text-primary font-medium hover:bg-gray-50"
                data-testid="mobile-nav-check-balance"
              >
                Check Balance
              </button>
              <button
                onClick={() => scrollToSection('info')}
                className="block w-full text-left px-4 py-2 text-muted hover:bg-gray-50"
                data-testid="mobile-nav-information"
              >
                Information
              </button>
              <button
                onClick={() => scrollToSection('faq')}
                className="block w-full text-left px-4 py-2 text-muted hover:bg-gray-50"
                data-testid="mobile-nav-faq"
              >
                FAQ
              </button>
              <button
                onClick={() => scrollToSection('security')}
                className="block w-full text-left px-4 py-2 text-muted hover:bg-gray-50"
                data-testid="mobile-nav-security"
              >
                Security
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
