import { Store, Utensils, Globe, Heart, Shield, Clock, Smartphone, TrendingUp, Gift, TriangleAlert, Eye, Lock, UserCheck, Lightbulb } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import GiftCardForm from "@/components/gift-card-form";
import FAQSection from "@/components/faq-section";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="bg-gray-50 font-inter">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <GiftCardForm />
        
        {/* Information Section */}
        <section id="info" className="mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="info-title">
              About Gift Cards
            </h2>
            <p className="text-muted max-w-3xl mx-auto" data-testid="info-description">
              Learn more about different types of gift cards, their benefits, and how to use them effectively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300" data-testid="card-retail">
              <div className="w-12 h-12 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <Store className="text-primary text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid="retail-title">
                Retail Gift Cards
              </h3>
              <p className="text-muted mb-4" data-testid="retail-description">
                Perfect for shopping at specific stores or chains. These cards can typically be used both online and in physical locations.
              </p>
              <ul className="text-sm text-muted space-y-1">
                <li data-testid="retail-feature-1">• Store-specific usage</li>
                <li data-testid="retail-feature-2">• Online and in-store acceptance</li>
                <li data-testid="retail-feature-3">• No expiration fees</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300" data-testid="card-restaurant">
              <div className="w-12 h-12 bg-secondary bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <Utensils className="text-secondary text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid="restaurant-title">
                Restaurant Gift Cards
              </h3>
              <p className="text-muted mb-4" data-testid="restaurant-description">
                Ideal for dining experiences at your favorite restaurants or exploring new culinary adventures.
              </p>
              <ul className="text-sm text-muted space-y-1">
                <li data-testid="restaurant-feature-1">• Single or multi-restaurant use</li>
                <li data-testid="restaurant-feature-2">• Perfect for special occasions</li>
                <li data-testid="restaurant-feature-3">• Often include bonus value</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300" data-testid="card-digital">
              <div className="w-12 h-12 bg-accent bg-opacity-10 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-accent text-xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3" data-testid="digital-title">
                Digital Gift Cards
              </h3>
              <p className="text-muted mb-4" data-testid="digital-description">
                Convenient electronic cards that can be delivered instantly and used for online purchases.
              </p>
              <ul className="text-sm text-muted space-y-1">
                <li data-testid="digital-feature-1">• Instant delivery</li>
                <li data-testid="digital-feature-2">• Easy to redeem online</li>
                <li data-testid="digital-feature-3">• Environmentally friendly</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="mb-12 bg-white rounded-xl shadow-lg p-8" data-testid="benefits-section">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="benefits-title">
              Why Choose Gift Cards?
            </h2>
            <p className="text-muted max-w-2xl mx-auto" data-testid="benefits-description">
              Gift cards offer flexibility, security, and convenience for both gift-givers and recipients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start" data-testid="benefit-perfect-gift">
                <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <Heart className="text-primary text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-perfect-gift-title">
                    Perfect Gift Solution
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-perfect-gift-description">
                    Allow recipients to choose exactly what they want, making gift-giving stress-free and meaningful.
                  </p>
                </div>
              </div>

              <div className="flex items-start" data-testid="benefit-secure">
                <div className="w-8 h-8 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <Shield className="text-secondary text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-secure-title">
                    Secure & Protected
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-secure-description">
                    Gift cards offer better security than cash and can often be replaced if lost or stolen.
                  </p>
                </div>
              </div>

              <div className="flex items-start" data-testid="benefit-no-rush">
                <div className="w-8 h-8 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <Clock className="text-accent text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-no-rush-title">
                    No Rush to Spend
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-no-rush-description">
                    Most gift cards don't expire quickly, giving recipients time to find the perfect purchase.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start" data-testid="benefit-digital">
                <div className="w-8 h-8 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <Smartphone className="text-primary text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-digital-title">
                    Digital Convenience
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-digital-description">
                    Many gift cards can be stored digitally in apps or wallets for easy access and use.
                  </p>
                </div>
              </div>

              <div className="flex items-start" data-testid="benefit-budget">
                <div className="w-8 h-8 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <TrendingUp className="text-secondary text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-budget-title">
                    Budget Control
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-budget-description">
                    Help manage spending by setting a specific amount, perfect for teenagers or budget-conscious shopping.
                  </p>
                </div>
              </div>

              <div className="flex items-start" data-testid="benefit-promotions">
                <div className="w-8 h-8 bg-accent bg-opacity-10 rounded-full flex items-center justify-center mt-1 mr-4">
                  <Gift className="text-accent text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2" data-testid="benefit-promotions-title">
                    Special Promotions
                  </h3>
                  <p className="text-muted text-sm" data-testid="benefit-promotions-description">
                    Often come with bonus value or special offers, providing extra value for your purchase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <FAQSection />

        {/* Security Tips Section */}
        <section id="security" className="mb-12 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl p-8" data-testid="security-section">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="text-red-600 text-2xl" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4" data-testid="security-title">
              Gift Card Security Tips
            </h2>
            <p className="text-muted max-w-2xl mx-auto" data-testid="security-description">
              Protect yourself from scams and keep your gift cards secure with these important safety guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-sm" data-testid="security-tip-scams">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center mr-3">
                    <TriangleAlert className="text-red-600 text-sm" />
                  </div>
                  <h3 className="font-semibold text-gray-900" data-testid="scams-title">
                    Avoid Scams
                  </h3>
                </div>
                <ul className="text-sm text-muted space-y-2">
                  <li data-testid="scam-tip-1">• Never give gift card information over the phone to unknown callers</li>
                  <li data-testid="scam-tip-2">• Legitimate companies won't ask for gift card payments</li>
                  <li data-testid="scam-tip-3">• Be wary of urgent requests for gift card numbers</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm" data-testid="security-tip-inspect">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <Eye className="text-blue-600 text-sm" />
                  </div>
                  <h3 className="font-semibold text-gray-900" data-testid="inspect-title">
                    Inspect Before Purchase
                  </h3>
                </div>
                <ul className="text-sm text-muted space-y-2">
                  <li data-testid="inspect-tip-1">• Check that the protective coating is intact</li>
                  <li data-testid="inspect-tip-2">• Look for signs of tampering or damage</li>
                  <li data-testid="inspect-tip-3">• Ensure the card is properly activated at purchase</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-lg p-6 shadow-sm" data-testid="security-tip-safe">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <Lock className="text-green-600 text-sm" />
                  </div>
                  <h3 className="font-semibold text-gray-900" data-testid="safe-title">
                    Keep Information Safe
                  </h3>
                </div>
                <ul className="text-sm text-muted space-y-2">
                  <li data-testid="safe-tip-1">• Treat gift cards like cash - keep them secure</li>
                  <li data-testid="safe-tip-2">• Don't share card numbers publicly or on social media</li>
                  <li data-testid="safe-tip-3">• Keep purchase receipts as proof of ownership</li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-sm" data-testid="security-tip-trusted">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <UserCheck className="text-purple-600 text-sm" />
                  </div>
                  <h3 className="font-semibold text-gray-900" data-testid="trusted-title">
                    Buy from Trusted Sources
                  </h3>
                </div>
                <ul className="text-sm text-muted space-y-2">
                  <li data-testid="trusted-tip-1">• Purchase from authorized retailers only</li>
                  <li data-testid="trusted-tip-2">• Avoid buying from auction sites or unknown sellers</li>
                  <li data-testid="trusted-tip-3">• Register your card when possible for added protection</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg" data-testid="pro-tip">
            <div className="flex items-start">
              <Lightbulb className="text-yellow-600 mt-1 mr-3" />
              <div>
                <h4 className="font-semibold text-yellow-800 mb-1" data-testid="pro-tip-title">
                  Pro Tip
                </h4>
                <p className="text-yellow-700 text-sm" data-testid="pro-tip-description">
                  Take a photo of your gift card (front and back) and store it securely. This can help with replacement if the physical card is lost or damaged.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
