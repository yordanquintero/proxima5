import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";

export default function PrivacyPolicy() {
  return (
    <div className="bg-gray-50 font-inter min-h-screen">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Link href="/">
            <button className="flex items-center text-primary hover:text-blue-700 transition-colors" data-testid="back-button">
              <ArrowLeft size={20} className="mr-2" />
              Back to Home
            </button>
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6" data-testid="privacy-policy-title">
            Privacy Policy
          </h1>
          
          <p className="text-gray-600 mb-6" data-testid="last-updated">
            Last updated: {new Date().toLocaleDateString()}
          </p>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Information We Collect</h2>
              <p className="text-gray-700 mb-4">
                We collect information you provide directly to us, such as when you use our gift card balance checking service. This may include:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Gift card numbers and related information for balance checking purposes</li>
                <li>Device information and IP addresses</li>
                <li>Usage data and analytics information</li>
                <li>Cookies and similar tracking technologies</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">How We Use Your Information</h2>
              <p className="text-gray-700 mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Provide and maintain our gift card checking services</li>
                <li>Process and respond to your inquiries</li>
                <li>Improve our website and services</li>
                <li>Comply with legal obligations</li>
                <li>Serve relevant advertisements through Google Ads and other advertising partners</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Advertising and Analytics</h2>
              <p className="text-gray-700 mb-4">
                We use Google Ads and other third-party advertising services to display relevant advertisements. These services may use cookies and similar technologies to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>Show you personalized ads based on your interests</li>
                <li>Measure ad performance and effectiveness</li>
                <li>Provide analytics about website usage</li>
                <li>Enable remarketing to users who have visited our site</li>
              </ul>
              <p className="text-gray-700 mb-4">
                You can opt out of personalized advertising by visiting the Google Ads Settings page or the Network Advertising Initiative opt-out page.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Security</h2>
              <p className="text-gray-700 mb-4">
                We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Data Retention</h2>
              <p className="text-gray-700 mb-4">
                We retain your information only as long as necessary to provide our services and comply with legal obligations. Gift card information entered for balance checking is not permanently stored on our servers.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Rights</h2>
              <p className="text-gray-700 mb-4">
                Depending on your location, you may have certain rights regarding your personal information, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 mb-4">
                <li>The right to access your personal information</li>
                <li>The right to correct or update your information</li>
                <li>The right to delete your information</li>
                <li>The right to opt out of certain data processing activities</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Third-Party Services</h2>
              <p className="text-gray-700 mb-4">
                Our website may contain links to third-party websites or services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibent text-gray-900 mb-4">Children's Privacy</h2>
              <p className="text-gray-700 mb-4">
                Our service is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Changes to This Privacy Policy</h2>
              <p className="text-gray-700 mb-4">
                We may update this privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last updated" date.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this privacy policy, please contact us at:
              </p>
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-gray-700">Email: privacy@giftcardchecker.com</p>
                <p className="text-gray-700">Address: 123 Privacy Street, Data City, DC 12345</p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}