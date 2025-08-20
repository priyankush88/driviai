import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Microchip, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoUrl from "@/assets/logo.jpg";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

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
