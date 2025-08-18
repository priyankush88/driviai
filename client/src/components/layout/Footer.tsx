import { Link } from "wouter";
import { Microchip, Phone, Mail, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-drivi-dark text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-drivi-blue to-drivi-light-blue rounded-full flex items-center justify-center">
                <Microchip className="h-4 w-4 text-white" />
              </div>
              <span className="ml-2 text-2xl font-bold">Drivi.AI</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-lg">
              Empowering small and medium businesses with AI-powered IT solutions. We're not just a vendor - we're your digital growth partner.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-drivi-blue hover:bg-blue-700 p-3 rounded-full transition-colors duration-300">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="bg-drivi-blue hover:bg-blue-700 p-3 rounded-full transition-colors duration-300">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="bg-drivi-blue hover:bg-blue-700 p-3 rounded-full transition-colors duration-300">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="bg-drivi-blue hover:bg-blue-700 p-3 rounded-full transition-colors duration-300">
                <Instagram className="h-4 w-4" />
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
            <span>8390388389</span>
            <Mail className="h-4 w-4" />
            <span>drivi.ai@outlook.com</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
