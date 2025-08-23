
import { Link } from "wouter";
import { Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-drivi-blue text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-drivi-orange">Drivi.AI</h3>
            <p className="text-gray-300">
              AI-powered IT solutions provider specializing in affordable web design, business automation, and AI consulting for growing businesses.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm">contact@drivi-ai.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm">+91-XXXXXXXXXX</span>
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2" />
                <span className="text-sm">India</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Our Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/services#ai-consulting" className="hover:text-drivi-orange transition-colors">
                  AI Consulting Services
                </Link>
              </li>
              <li>
                <Link href="/services#web-design" className="hover:text-drivi-orange transition-colors">
                  Professional Web Design
                </Link>
              </li>
              <li>
                <Link href="/services#business-automation" className="hover:text-drivi-orange transition-colors">
                  Business Automation
                </Link>
              </li>
              <li>
                <Link href="/services#prototype-development" className="hover:text-drivi-orange transition-colors">
                  Fast Prototype Development
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Company</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/about" className="hover:text-drivi-orange transition-colors">
                  About Drivi.AI
                </Link>
              </li>
              <li>
                <Link href="/why-choose-us" className="hover:text-drivi-orange transition-colors">
                  Why Choose Us
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-drivi-orange transition-colors">
                  Client Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-drivi-orange transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="text-lg font-bold">Support & Resources</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link href="/faq" className="hover:text-drivi-orange transition-colors">
                  FAQ - Common Questions
                </Link>
              </li>
              <li>
                <span className="text-drivi-orange font-semibold">24/7 AI Support</span>
              </li>
              <li>
                <span>48hrs Prototype Guarantee</span>
              </li>
              <li>
                <Link href="/contact" className="hover:text-drivi-orange transition-colors">
                  Get Free Consultation
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-300 text-sm mb-4 md:mb-0">
              © 2024 Drivi.AI. All rights reserved. AI-powered IT solutions for business growth.
            </div>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-drivi-orange transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-drivi-orange transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          {/* Additional SEO Links */}
          <div className="mt-6 text-center">
            <div className="flex flex-wrap justify-center gap-4 text-xs text-gray-400">
              <span>Keywords: AI solutions, IT services, web design, business automation, affordable website development</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { Link } from "wouter";
import { Microchip, Phone, Mail } from "lucide-react";
import { SiFacebook, SiLinkedin, SiX, SiInstagram, SiWhatsapp } from "react-icons/si";
import logoUrl from "@/assets/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-drivi-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center mb-6">
              <img 
                src={logoUrl} 
                alt="Drivi.AI Logo" 
                className="h-8 w-auto object-contain"
              />
              <span className="ml-2 text-2xl font-bold">Drivi.AI</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-lg">
              Empowering small and medium businesses with AI-powered IT solutions. We're not just a vendor - we're your digital growth partner.
            </p>
            <div className="flex space-x-4">
              <a href="https://wa.me/919832208259" target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-green-600 p-3 rounded-full transition-colors duration-300 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center">
                <SiWhatsapp className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="bg-[#1877F2] hover:bg-blue-700 p-3 rounded-full transition-colors duration-300 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center">
                <SiFacebook className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="bg-[#0A66C2] hover:bg-blue-700 p-3 rounded-full transition-colors duration-300 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center">
                <SiLinkedin className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="bg-black hover:bg-gray-800 p-3 rounded-full transition-colors duration-300 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center">
                <SiX className="h-4 w-4 text-white" />
              </a>
              <a href="#" className="bg-gradient-to-br from-[#405DE6] via-[#5851DB] via-[#833AB4] via-[#C13584] via-[#E1306C] to-[#FD1D1D] hover:opacity-80 p-3 rounded-full transition-all duration-300 touch-manipulation min-h-[44px] min-w-[44px] flex items-center justify-center">
                <SiInstagram className="h-4 w-4 text-white" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-drivi-orange">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services" className="hover:text-drivi-orange transition-colors duration-300">Web Design</Link></li>
              <li><Link href="/services" className="hover:text-drivi-orange transition-colors duration-300">Billing Software</Link></li>
              <li><Link href="/services" className="hover:text-drivi-orange transition-colors duration-300">Inventory Management</Link></li>
              <li><Link href="/services" className="hover:text-drivi-orange transition-colors duration-300">AI Consulting</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-drivi-orange">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/contact" className="hover:text-drivi-orange transition-colors duration-300">24/7 Support</Link></li>
              <li><Link href="/faq" className="hover:text-drivi-orange transition-colors duration-300">FAQ</Link></li>
              <li><Link href="/contact" className="hover:text-drivi-orange transition-colors duration-300">Free Consultation</Link></li>
              <li><Link href="/testimonials" className="hover:text-drivi-orange transition-colors duration-300">Success Stories</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2024 Drivi.AI. All rights reserved. | SSL Secured | GDPR Compliant
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-drivi-orange transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-drivi-orange transition-colors duration-300">Terms of Service</a>
              <a href="#" className="hover:text-drivi-orange transition-colors duration-300">Cookie Policy</a>
            </div>
          </div>
          <div className="mt-4 flex justify-center items-center space-x-4 text-gray-400">
            <Phone className="h-4 w-4" />
            <span>9832208259</span>
            <Mail className="h-4 w-4" />
            <span>drivi.ai@outlook.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
