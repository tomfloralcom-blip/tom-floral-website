import { Mail, Phone, ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * Tom Floral Website - Terms and Policies Page
 * 
 * Design Philosophy:
 * - Clean, professional layout with consistent Helvetica typography
 * - Organized sections with clear hierarchy
 * - Easy navigation back to home
 * - Contact information prominently displayed
 */

export default function TermsAndPolicies() {
  const [scrollY, setScrollY] = useState(0);
  const [activeSection] = useState('wholesale');

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const getLinkClass = (sectionId: string) => {
    const baseClass = 'hover:text-yellow-100 transition-colors uppercase';
    if (activeSection === sectionId) {
      return `${baseClass} text-yellow-100 border-b-2 border-yellow-100 pb-1`;
    }
    return baseClass;
  };

  return (
    <div className="min-h-screen bg-[#F8F6F1]">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#8abb54] text-white shadow-md">
        <div className="container flex items-center justify-between py-6">
          <a href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <img
              src="/images/tomfloral-logo.png"
              alt="Tom Floral Logo"
              className="h-14 w-auto"
            />
          </a>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-12 text-lg font-bold tracking-wide">
            <a href="/" className="hover:text-yellow-100 transition-colors uppercase">Home</a>
            <a href="/#about" className="hover:text-yellow-100 transition-colors uppercase">About</a>
            <a href="/#services" className="hover:text-yellow-100 transition-colors uppercase">Services</a>
            <a href="/#special-orders" className="hover:text-yellow-100 transition-colors uppercase">Special Orders</a>
            <a href="/#wholesale" className={getLinkClass('wholesale')}>Wholesale</a>
            <a href="/#contact" className="hover:text-yellow-100 transition-colors uppercase">Contact</a>
          </nav>

          {/* Back to Home Link */}
          <a href="/" className="flex items-center gap-2 hover:text-yellow-100 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span className="text-lg font-bold tracking-wide uppercase">Back</span>
          </a>
        </div>
      </header>

      {/* Page Title Section */}
      <section className="py-16 md:py-24 bg-white border-b-4 border-[#8abb54]">
        <div className="container">
          <h1 className="text-4xl md:text-5xl font-bold text-[#5B7C5B] mb-4">
            Terms and Policies
          </h1>
          <div className="w-16 h-1 bg-[#C17A4A]"></div>
          <p className="text-xl md:text-2xl text-gray-700 mt-6">
            Comprehensive information about our ordering process, pricing, payment terms, and policies.
          </p>
        </div>
      </section>

      {/* Special Import Orders */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Special Import Orders</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Minimum Order Quantity (MOQ), delivery timelines, and payment terms are agreed upon prior to order confirmation.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>A 30% non-refundable deposit is required at the time of confirmation; the balance is due upon shipment (FOB China Port).</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Shipping options: FedEx Express or ocean freight (depending on order volume and timing).</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Estimated delivery time: 90–120 days from order confirmation.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Confirmed special import orders cannot be canceled.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 bg-[#F8F6F1]">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Pricing</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>All prices are wholesale and locked in at the time of order confirmation.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Items are sold in multiples of the stated minimum quantity per item.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Shipping costs (including any applicable import duties) are charged at actual rates. All freight is prepaid and added to the invoice.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>All sales are final. No returns accepted (see Shortages and Damages section for claims process).</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Placing Orders */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Placing Orders</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            <p>To place an order, please call <a href="tel:9253606388" className="text-[#8abb54] hover:underline font-semibold">925-360-6388</a> or email <a href="mailto:support@tomfloral.com" className="text-[#8abb54] hover:underline font-semibold">support@tomfloral.com</a>. Our business hours are 10:00 a.m. to 4:00 p.m. Pacific Time (PT), Monday through Friday.</p>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>If you are a returning customer, including your account number will help process your order faster.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Please specify your required ship date and any cancellation date (if applicable).</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>When ordering by email, include: buyer's name, company name, billing and shipping addresses, phone number, and email address. Incomplete information may delay processing.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Orders ship on the requested ship date whenever possible.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Unavailable items will be placed on backorder and shipped as soon as stock arrives.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span>Confirmed orders cannot be canceled.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Payment Terms */}
      <section className="py-16 md:py-24 bg-[#F8F6F1]">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Payment Terms</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed">
            <ul className="space-y-3">
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span><span className="font-semibold">Credit Card:</span> We accept Mastercard, Visa, American Express, and Discover.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span><span className="font-semibold">Net 30 Terms:</span> Available with approved credit only.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-[#C17A4A] font-bold">•</span>
                <span><span className="font-semibold">New Customers:</span> A credit card is required for your first order. To apply for Net 30 credit terms, please provide three (3) trade credit references for approval.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Shortages and Damages */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Shortages and Damages</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-4 text-lg md:text-xl text-gray-700 leading-relaxed">
            <p>All claims for shortages or damages must be reported within 10 days of receipt via email to <a href="mailto:support@tomfloral.com" className="text-[#8abb54] hover:underline font-semibold">support@tomfloral.com</a>. Please include clear photos of any damaged items in your claim.</p>
          </div>
        </div>
      </section>

      {/* Returns / Important Notes */}
      <section className="py-16 md:py-24 bg-[#F8F6F1]">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Returns / Important Notes</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            <div>
              <h3 className="text-2xl font-bold text-[#5B7C5B] mb-3">Returns</h3>
              <p>No returns are accepted on Special Import Orders.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#5B7C5B] mb-3">Important Note</h3>
              <p>All products are intended for decorative use only unless otherwise specified. As our items are handmade and hand-colored, natural variations in color, shape, and size may occur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Policy */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Privacy Policy</h2>
          <div className="w-12 h-1 bg-[#C17A4A] mb-8"></div>
          <div className="space-y-6 text-lg md:text-xl text-gray-700 leading-relaxed">
            <p>Tom Floral, Inc. is committed to protecting your online privacy and handling any personally identifiable information ("Personal Information") you share with us responsibly.</p>
            <p>This Privacy Policy explains how we treat the Personal Information you provide, which may include your name, address, email address, phone number, or other contact details.</p>
            <p>Tomfloral.com is a business-to-business website. We collect only the information necessary to facilitate transactions and support your customer relationship with Tom Floral, Inc. All information you provide is kept confidential and used solely to maintain and enhance that relationship.</p>
            <p>Third-party websites or services linked from our site operate under their own privacy and data collection policies. Tom Floral, Inc. bears no responsibility or liability for those independent practices.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 md:py-24 bg-[#5B7C5B] text-white">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Questions?</h2>
          <p className="text-xl md:text-2xl mb-8">Contact us for more information about our terms and policies.</p>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <a href="mailto:support@tomfloral.com" className="flex items-center gap-3 text-lg md:text-xl hover:text-yellow-100 transition-colors">
              <Mail className="w-6 h-6" />
              support@tomfloral.com
            </a>
            <a href="tel:9253606388" className="flex items-center gap-3 text-lg md:text-xl hover:text-yellow-100 transition-colors">
              <Phone className="w-6 h-6" />
              925-360-6388
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2C2C2C] text-white py-16">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-4">Tom Floral, Inc.</h4>
              <p className="text-lg md:text-xl text-gray-300">
                Premier wholesale importer of handmade natural crafts since 1986.
              </p>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-4">Quick Links</h4>
              <ul className="space-y-3 text-lg md:text-xl text-gray-300">
                <li><a href="/#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="/#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="/#special-orders" className="hover:text-white transition-colors">Special Orders</a></li>
                <li><a href="/#wholesale" className="hover:text-white transition-colors">Wholesale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-4">Policies</h4>
              <ul className="space-y-3 text-lg md:text-xl text-gray-300">
                <li><a href="/terms-and-policies#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="/terms-and-policies#payment-terms" className="hover:text-white transition-colors">Payment Terms</a></li>
                <li><a href="/terms-and-policies#returns" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="/terms-and-policies#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-4">Contact</h4>
              <ul className="space-y-3 text-lg md:text-xl text-gray-300">
                <li><a href="mailto:support@tomfloral.com" className="hover:text-white transition-colors">support@tomfloral.com</a></li>
                <li><a href="tel:9253606388" className="hover:text-white transition-colors">925-360-6388</a></li>
                <li className="text-base md:text-lg pt-2">39 years of trusted service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-lg md:text-xl text-gray-300">
            <p>&copy; 2026 Tom Floral, Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
