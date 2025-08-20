import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Microchip, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoUrl from "@/assets/logo.jpg";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const [sparkleAnimation, setSparkleAnimation] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  // Popup animation cycle: show for 20s, hide for 10s, repeat
  useEffect(() => {
    if (location === "/" || location === "") {
      // First popup after 3 seconds
      const firstTimer = setTimeout(() => {
        setSparkleAnimation(true);
        setShowOfferPopup(true);
      }, 3000);

      // Hide after 20 seconds
      const hideTimer = setTimeout(() => {
        setShowOfferPopup(false);
        setSparkleAnimation(false);
      }, 23000);

      // Show again after 30 seconds (10s break)
      const secondTimer = setTimeout(() => {
        setSparkleAnimation(true);
        setShowOfferPopup(true);
      }, 33000);

      // Hide second time after 20 seconds
      const hideSecondTimer = setTimeout(() => {
        setShowOfferPopup(false);
        setSparkleAnimation(false);
      }, 53000);

      // Show third time after 40 seconds (10s break)
      const thirdTimer = setTimeout(() => {
        setSparkleAnimation(true);
        setShowOfferPopup(true);
      }, 63000);

      // Hide third time after 20 seconds
      const hideThirdTimer = setTimeout(() => {
        setShowOfferPopup(false);
        setSparkleAnimation(false);
      }, 83000);

      return () => {
        clearTimeout(firstTimer);
        clearTimeout(hideTimer);
        clearTimeout(secondTimer);
        clearTimeout(hideSecondTimer);
        clearTimeout(thirdTimer);
        clearTimeout(hideThirdTimer);
      };
    }
  }, [location]);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/why-choose-us", label: "Why Drivi.AI" },
    { href: "/about", label: "About" },
    { href: "/testimonials", label: "Testimonials" },
    { href: "/faq", label: "FAQ" },
  ];

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-2xl sticky top-0 z-50 border-b-4 border-drivi-orange vibrant-border rounded-3xl m-4 nav-3d-effect animate-pulse-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <div className="relative">
                <img 
                  src={logoUrl} 
                  alt="Drivi.AI Logo" 
                  className="h-12 w-auto object-contain animate-rotate-slow"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-drivi-blue/20 to-drivi-orange/20 rounded-full animate-pulse"></div>
                
                {/* Sparkling Animation */}
                {sparkleAnimation && (
                  <>
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
                    <div className="absolute top-2 -left-2 w-2 h-2 bg-white rounded-full animate-pulse delay-150"></div>
                    <div className="absolute -bottom-1 left-1 w-2 h-2 bg-orange-300 rounded-full animate-bounce delay-300"></div>
                    <Sparkles className="absolute -top-2 left-1/2 transform -translate-x-1/2 h-4 w-4 text-yellow-400 animate-spin" />
                  </>
                )}
                
                {/* Animated Offer Popup */}
                {showOfferPopup && (
                  <div className="fixed top-80 left-1/2 transform -translate-x-1/2 z-50 animate-logoToPopup">
                    <div className="bg-gradient-to-r from-red-500/80 to-orange-500/80 backdrop-blur-sm text-white p-6 rounded-2xl shadow-2xl min-w-[320px] max-w-[380px] border-2 border-white/30 relative animate-professionalBounce">
                      {/* Arrow pointing down towards the main content */}
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-red-500/80 rotate-45 animate-arrowGlow"></div>
                      
                      {/* Close button */}
                      <button 
                        onClick={() => {
                          setShowOfferPopup(false);
                          setSparkleAnimation(false);
                        }}
                        className="absolute top-2 right-2 text-white hover:text-gray-200 transition-colors"
                      >
                        <X className="h-4 w-4" />
                      </button>

                      <div className="text-center">
                        <div className="mb-2">
                          <span className="inline-block bg-yellow-400 text-red-600 px-3 py-1 rounded-full text-xs font-black animate-pulse">
                            🔥 LIMITED OFFER 🔥
                          </span>
                        </div>
                        <h3 className="text-lg font-black mb-2">
                          Professional Website
                        </h3>
                        <div className="text-2xl font-black mb-2">
                          ₹4,999/-
                        </div>
                        <p className="text-sm font-bold mb-2 text-yellow-100">
                          Boost your Business in this Diwali and stay ahead
                        </p>
                        <p className="text-sm mb-3">
                          No Hidden Costs • Fully Responsive
                        </p>
                        <Link href="/services#exclusive-offer">
                          <Button 
                            onClick={() => {
                              setShowOfferPopup(false);
                              setSparkleAnimation(false);
                            }}
                            className="bg-white text-red-600 hover:bg-gray-100 w-full text-sm py-2 font-bold rounded-lg transition-all duration-300 hover:scale-105"
                          >
                            Know More <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <span className="ml-3 text-2xl font-bold drivi-gradient-text animate-gradient">Drivi.AI</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-bold transition-colors duration-300 ${
                  location === link.href
                    ? "text-drivi-orange font-extrabold"
                    : "text-drivi-blue hover:text-drivi-orange high-contrast-text"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact">
              <Button className="drivi-gradient-button">
                Contact Us
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleMenu}
              className="text-drivi-blue touch-manipulation min-h-[44px] min-w-[44px]"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-drivi-dark">
          <div className="px-4 pt-4 pb-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-white hover:text-drivi-orange py-3 font-medium transition-colors duration-300 min-h-[44px] touch-manipulation"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="block pt-4" onClick={() => setIsOpen(false)}>
              <Button className="drivi-gradient-button-orange w-full min-h-[44px] touch-manipulation">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
