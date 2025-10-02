import { Gift, Twitter, Facebook, Mail } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Gift className="text-primary text-xl mr-2" data-testid="footer-logo" />
              <span className="text-lg font-semibold" data-testid="footer-title">
                Gift Card Checker
              </span>
            </div>
            <p className="text-gray-400 text-sm" data-testid="footer-description">
              Your trusted platform for checking gift card balances and learning about gift card security.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="quick-links-title">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <button
                  onClick={() => scrollToSection('checker')}
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-check-balance"
                >
                  Check Balance
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('info')}
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-card-information"
                >
                  Card Information
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('faq')}
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-faq"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('security')}
                  className="hover:text-white transition-colors"
                  data-testid="footer-link-security-tips"
                >
                  Security Tips
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="support-title">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="footer-link-help-center">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="footer-link-contact-us">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors" data-testid="footer-link-report-issues">
                  Report Issues
                </a>
              </li>
              <li>
                <a href="/privacy-policy" className="hover:text-white transition-colors" data-testid="footer-link-privacy-policy">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms-conditions" className="hover:text-white transition-colors" data-testid="footer-link-terms-conditions">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4" data-testid="stay-secure-title">Stay Secure</h3>
            <p className="text-sm text-gray-400 mb-4" data-testid="security-message">
              Always verify gift card information through official channels and never share your card details with unknown parties.
            </p>
            <div className="flex space-x-3">
              <Twitter 
                className="text-gray-400 hover:text-white cursor-pointer transition-colors" 
                size={20}
                data-testid="social-twitter"
              />
              <Facebook 
                className="text-gray-400 hover:text-white cursor-pointer transition-colors" 
                size={20}
                data-testid="social-facebook"
              />
              <Mail 
                className="text-gray-400 hover:text-white cursor-pointer transition-colors" 
                size={20}
                data-testid="social-email"
              />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm mb-2" data-testid="copyright">
            © 2024 Gift Card Checker. All rights reserved. This is a demonstration platform.
          </p>
          <p className="text-gray-400 text-xs" data-testid="disclaimer">
            This website uses cookies and may display personalized advertisements. By using this site, you consent to our use of cookies and agree to our <a href="/privacy-policy" className="underline hover:text-white">Privacy Policy</a> and <a href="/terms-conditions" className="underline hover:text-white">Terms & Conditions</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
