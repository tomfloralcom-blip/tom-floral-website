import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import { useEffect, useState, useRef } from "react";

const useScrollAnimation = () => {
  const [visibleElements, setVisibleElements] = useState(new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleElements((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-scroll-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return visibleElements;
};

/**
 * Tom Floral Website - Botanical Elegance Design
 * 
 * Design Philosophy:
 * - Organic asymmetry with staggered layouts
 * - Deep sage green (#5B7C5B) primary color with terracotta accents (#C17A4A)
 * - Playfair Display serif for elegant headings, Outfit sans-serif for body
 * - Generous whitespace and natural transitions
 * - Seasonal storytelling through color and imagery
 */

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const visibleElements = useScrollAnimation();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      
      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }
      
      const sections = ['about', 'services', 'special-orders', 'wholesale', 'contact'];
      let currentSection = 'home';
      
      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 200) {
            currentSection = sectionId;
          }
        }
      }
      
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const getLinkClass = (sectionId: string) => {
    const baseClass = 'hover:text-yellow-100 transition-colors uppercase';
    if (activeSection === sectionId) {
      return `${baseClass} text-yellow-100 border-b-2 border-yellow-100 pb-1`;
    }
    return baseClass;
  };

  const getMobileLinkClass = (sectionId: string) => {
    const baseClass = 'hover:text-yellow-100 transition-colors uppercase font-bold text-lg';
    if (activeSection === sectionId) {
      return `${baseClass} text-yellow-100 border-l-4 border-yellow-100 pl-2`;
    }
    return baseClass;
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showBackToTop = scrollY > 300;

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
            <a href="/" className={activeSection === 'home' ? 'text-yellow-100 border-b-2 border-yellow-100 pb-1 uppercase' : 'hover:text-yellow-100 transition-colors uppercase'}>Home</a>
            <a href="#about" className={getLinkClass('about')}>About</a>
            <a href="#services" className={getLinkClass('services')}>Services</a>
            <a href="#special-orders" className={getLinkClass('special-orders')}>Special Orders</a>
            <a href="#wholesale" className={getLinkClass('wholesale')}>Wholesale</a>
            <a href="#contact" className={getLinkClass('contact')}>Contact</a>
          </nav>

          {/* Mobile Hamburger Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden flex flex-col gap-1.5 hover:opacity-80 transition-opacity"
            aria-label="Toggle mobile menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#7a9b4a] border-t border-white/20">
            <nav className="container flex flex-col gap-4 py-4">
              <a
                href="/"
                onClick={handleNavClick}
                className={activeSection === 'home' ? 'text-yellow-100 border-l-4 border-yellow-100 pl-2 uppercase font-bold text-lg' : 'hover:text-yellow-100 transition-colors uppercase font-bold text-lg'}
              >
                Home
              </a>
              <a
                href="#about"
                onClick={handleNavClick}
                className={getMobileLinkClass('about')}
              >
                About
              </a>
              <a
                href="#services"
                onClick={handleNavClick}
                className={getMobileLinkClass('services')}
              >
                Services
              </a>
              <a
                href="#special-orders"
                onClick={handleNavClick}
                className={getMobileLinkClass('special-orders')}
              >
                Special Orders
              </a>
              <a
                href="#wholesale"
                onClick={handleNavClick}
                className={getMobileLinkClass('wholesale')}
              >
                Wholesale
              </a>
              <a
                href="#contact"
                onClick={handleNavClick}
                className={getMobileLinkClass('contact')}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden">
        <img
          src="/images/hero-main.jpg?v=2025-01-05-1"
          alt="Tom Floral handmade crafts display"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/0"></div>
        <div className="relative container z-10 flex justify-center">
          <div className="space-y-6 text-center max-w-4xl">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight md:whitespace-nowrap" style={{textShadow: '0 2px 4px rgba(0, 0, 0, 0.5), 0 4px 8px rgba(0, 0, 0, 0.6), 0 8px 16px rgba(0, 0, 0, 0.7), 0 12px 24px rgba(0, 0, 0, 0.8)'}}>
              Handmade Natural Crafts
            </h1>
            <p className="text-4xl md:text-5xl text-white/90 font-semibold" style={{textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)'}}>
              Best in Style and Value
            </p>
            <p className="text-4xl md:text-5xl text-white/80" style={{textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)'}}>
              Specializing in Manufacturing for Import
            </p>
            <p className="text-2xl md:text-3xl text-white/80" style={{textShadow: '0 2px 8px rgba(0, 0, 0, 0.7)'}}>
              Wholesale Importer and custom manufacturer for the gift & home-décor market.
            </p>

          </div>
        </div>
      </section>

      {/* Latest Collections Banner */}
      <section id="collections" data-scroll-animate className={`py-12 md:py-16 bg-gradient-to-r from-[#8abb54] to-[#7a9b4a] text-white transition-all duration-1000 ${visibleElements.has('collections') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our Collections
              </h2>
              <p className="text-xl md:text-2xl text-green-50 mb-6">
                Discover our seasonal collections and best-selling handcrafted items. Fresh designs curated for the gift home-décor market.
              </p>
              <div className="flex gap-3 flex-wrap">
                <a href="/#services" className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors cursor-pointer">Spring Renewal</a>
                <a href="/#services" className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors cursor-pointer">Easter Joy</a>
                <a href="/#services" className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors cursor-pointer">Autumn Warmth</a>
                <a href="/#services" className="inline-block bg-white/20 px-4 py-2 rounded-full text-sm font-semibold hover:bg-white/30 transition-colors cursor-pointer">Festive Winter</a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Business Update Section */}
      <section id="about" data-scroll-animate className={`pt-32 md:pt-40 pb-16 md:pb-24 bg-white transition-all duration-1000 ${visibleElements.has('about') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#5B7C5B] mb-6">
                Welcome to Tom Floral, Inc.
              </h2>
              <div className="w-16 h-1 bg-[#C17A4A] mb-8"></div>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed mb-6">
                Since 1986, Tom Floral, Inc. has been a premier wholesale importer of unique, attractive handcrafts for the gift and home-décor market. Our collection features seasonal items for Easter/Spring, Fall/Thanksgiving, Halloween, Christmas, and everyday accents—all inspired by nature and artful design. We specialize in exclusive custom imports and welcome your original designs.
              </p>
              <div className="space-y-3 text-lg text-gray-700">
                <p><span className="font-semibold">Email:</span> <a href="mailto:support@tomfloral.com" className="text-[#8abb54] hover:underline">support@tomfloral.com</a></p>
                <p><span className="font-semibold">Phone:</span> <a href="tel:925-360-6388" className="text-[#8abb54] hover:underline">925-360-6388</a></p>
                <p><span className="font-semibold">Website:</span> <a href="https://www.tomfloral.com" target="_blank" rel="noopener noreferrer" className="text-[#8abb54] hover:underline">www.tomfloral.com</a></p>
              </div>
            </div>
            <div className="bg-[#F8F6F1] p-8 rounded-lg border-l-4 border-[#C17A4A]">
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Business Update</h3>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6">
                Our warehouse closed on November 24 2025, as we relocate and streamline operations. We remain dedicated to serving you with special orders, custom designs, and direct imports. Thank you for your support over 39 years; we look forward to this next chapter together!
              </p>
              <p className="text-base md:text-lg font-semibold text-[#5B7C5B] mb-4">- Tommy Tam</p>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                For inquiries or orders: <a href="mailto:support@tomfloral.com" className="text-[#8abb54] hover:underline">support@tomfloral.com</a> or visit <a href="https://www.tomfloral.com" target="_blank" rel="noopener noreferrer" className="text-[#8abb54] hover:underline">www.tomfloral.com</a>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" data-scroll-animate className={`pt-32 md:pt-40 pb-16 md:pb-24 bg-[#F8F6F1] transition-all duration-1000 ${visibleElements.has('services') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#5B7C5B] mb-6">
              Services: Our Seasons
            </h2>
            <p className="text-2xl md:text-3xl font-semibold text-[#8abb54] mb-2">
              Design, sampling, manufacturing & export — directly to you.
            </p>
          </div>

          {/* Seasonal Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Spring */}
            <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <img
                  src="/images/spring-seasonal.jpg?v=2025-01-05-1"
                  alt="Spring floral arrangements"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-3">Spring</h3>
              <p className="text-lg md:text-xl text-gray-600">
                Vibrant floral wreaths to celebrate renewal.
              </p>
            </div>

            {/* Easter */}
            <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <img
                  src="/images/easter-seasonal.jpg?v=2025-01-05-1"
                  alt="Easter bunny decorations"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-3">Easter</h3>
              <p className="text-lg md:text-xl text-gray-600">
                Charming bunnies and pastel accents for joyful holidays.
              </p>
            </div>

            {/* Fall */}
            <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <img
                  src="/images/fall-seasonal.jpg?v=2025-01-05-1"
                  alt="Fall owl decorations"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-3">Fall / Everyday Accents</h3>
              <p className="text-lg md:text-xl text-gray-600">
                Cozy owls and timeless pieces for year-round style.
              </p>
            </div>

            {/* Winter */}
            <div className="group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              <div className="relative overflow-hidden rounded-lg h-64 mb-4">
                <img
                  src="/images/winter-seasonal.jpg?v=2025-01-05-1"
                  alt="Winter deer decorations"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-3">Winter</h3>
              <p className="text-lg md:text-xl text-gray-600">
                Festive deer and holiday décor to warm any space.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <p className="text-lg md:text-xl text-gray-600">
              Contact: <a href="mailto:support@tomfloral.com" className="text-[#C17A4A] hover:underline">support@tomfloral.com</a> or <a href="tel:9253606388" className="text-[#C17A4A] hover:underline">925-360-6388</a>
            </p>
          </div>
        </div>
      </section>

      {/* Special Orders Section */}
      <section id="special-orders" data-scroll-animate className={`pt-32 md:pt-40 pb-16 md:pb-24 bg-white transition-all duration-1000 ${visibleElements.has('special-orders') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5B7C5B] mb-6">
            Special Import Orders
          </h2>
          <div className="w-16 h-1 bg-[#C17A4A] mb-8"></div>

          <p className="text-2xl md:text-3xl font-semibold text-[#8abb54] mb-2">
            We manufacture exclusive items to your specifications—new designs, past favorites, or seasonal offerings. Orders ship directly from our factory to you.
          </p>
          <div className="mb-12"></div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* How It Works */}
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">How it works</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#5B7C5B] text-white flex items-center justify-center font-bold">1</div>
                  <div>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">Design</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#5B7C5B] text-white flex items-center justify-center font-bold">2</div>
                  <div>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">Sampling</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#5B7C5B] text-white flex items-center justify-center font-bold">3</div>
                  <div>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">Ordering</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#5B7C5B] text-white flex items-center justify-center font-bold">4</div>
                  <div>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">Manufacturing</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#5B7C5B] text-white flex items-center justify-center font-bold">5</div>
                  <div>
                    <p className="text-lg md:text-xl font-semibold text-gray-800">Export</p>
                  </div>
                </div>
              </div>
              <ul className="mt-8 space-y-3 text-lg md:text-xl text-gray-700">
                <li className="flex gap-2">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>MOQ, delivery, and terms confirmed prior to order confirmation.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>Direct-from-factory shipping to streamline your supply chain.</span>
                </li>
              </ul>
            </div>

            {/* Key Terms */}
            <div className="bg-[#F8F6F1] p-8 rounded-lg border-l-4 border-[#C17A4A]">
              <h3 className="text-3xl md:text-4xl font-bold text-[#5B7C5B] mb-6">Key Terms</h3>
              <ul className="space-y-4 text-lg md:text-xl text-gray-700">
                <li className="flex gap-3">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>MOQ, delivery timelines, payment terms are agreed prior to order confirmation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>A 30% non-refundable deposit at confirmation; the balance due upon shipment (FOB China Port).</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>Shipment: FedEx Express or ocean freight (based on volume/timing).</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>Estimated delivery time: 90-120 days from order confirmation.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-[#C17A4A] font-bold">•</span>
                  <span>Confirmed special orders cannot be cancelled.</span>
                </li>
              </ul>
              <div className="mt-8 pt-6 border-t border-gray-300">
                <p className="text-lg md:text-xl text-gray-600">
                  Contact: <a href="mailto:support@tomfloral.com" className="text-[#C17A4A] hover:underline font-semibold">support@tomfloral.com</a> or <a href="tel:9253606388" className="text-[#C17A4A] hover:underline font-semibold">925-360-6388</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Get Started Section */}
      <section id="contact" data-scroll-animate className={`pt-32 md:pt-40 pb-16 md:pb-24 bg-[#5B7C5B] text-white transition-all duration-1000 ${visibleElements.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Get Started
          </h2>
          <p className="text-3xl md:text-4xl font-semibold mb-4 text-white">
            Your Trusted & Valuable Merchandizing Partner
          </p>
          <p className="text-2xl md:text-3xl font-semibold mb-12 max-w-2xl mx-auto text-white">
            Ready for custom imports? Get a Quote.
          </p>
          <div className="flex justify-center">
            <a href="mailto:support@tomfloral.com">
              <Button
                size="lg"
                className="bg-[#C17A4A] hover:bg-[#A0643A] text-white text-lg px-8 py-3"
              >
                <Mail className="w-5 h-5 mr-2" />
                Contact Us Now
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Wholesale Policy Section */}
      <section id="wholesale" data-scroll-animate className={`pt-32 md:pt-40 pb-16 md:pb-24 bg-white transition-all duration-1000 ${visibleElements.has('wholesale') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold text-[#5B7C5B] mb-6">
            Wholesale Policy
          </h2>
          <div className="w-16 h-1 bg-[#C17A4A] mb-8"></div>
          <p className="text-2xl md:text-3xl font-semibold text-[#8abb54] mb-2">
            Premier importer of handmade natural crafts for home decor and gifts.
          </p>
          <div className="mb-12"></div>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-[#5B7C5B] mb-6">Policy Key Topics</h3>
              <ul className="space-y-3 text-lg md:text-xl text-gray-700">
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Special Import Orders</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Pricing</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Placing Orders</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Payment Terms</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Shortages and Damages</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Returns / Important Notes</a>
                </li>
                <li className="flex gap-2">
                  <span className="text-[#C17A4A]">→</span>
                  <a href="/terms-and-policies" className="hover:text-[#5B7C5B] hover:underline">Privacy Policy</a>
                </li>
              </ul>
            </div>
            <div className="bg-[#F8F6F1] p-8 rounded-lg">
              <h3 className="text-2xl md:text-3xl font-bold text-[#5B7C5B] mb-4">Contact Information</h3>
              <p className="text-lg md:text-xl text-gray-700 mb-6">
                For inquiries about our wholesale policies or to request detailed documentation, please reach out to our team.
              </p>
              <div className="space-y-3">
                <a href="mailto:support@tomfloral.com" className="flex items-center gap-2 text-lg md:text-xl text-[#C17A4A] hover:underline font-semibold">
                  <Mail className="w-5 h-5" />
                  support@tomfloral.com
                </a>
                <a href="tel:9253606388" className="flex items-center gap-2 text-lg md:text-xl text-[#C17A4A] hover:underline font-semibold">
                  <Phone className="w-5 h-5" />
                  925-360-6388
                </a>
              </div>
            </div>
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
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
                <li><a href="#special-orders" className="hover:text-white transition-colors">Special Orders</a></li>
                <li><a href="#wholesale" className="hover:text-white transition-colors">Wholesale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl md:text-2xl font-bold mb-4">Policies</h4>
              <ul className="space-y-3 text-lg md:text-xl text-gray-300">
                <li><a href="/terms-and-policies" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="/terms-and-policies" className="hover:text-white transition-colors">Payment Terms</a></li>
                <li><a href="/terms-and-policies" className="hover:text-white transition-colors">Returns</a></li>
                <li><a href="/terms-and-policies" className="hover:text-white transition-colors">Privacy Policy</a></li>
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

      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 bg-[#8abb54] text-white p-3 rounded-full shadow-lg hover:bg-[#7a9b4a] transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#C17A4A]"
          aria-label="Back to top"
          title="Back to top"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>
      )}
    </div>
  );
}
