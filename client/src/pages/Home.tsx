import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Phone, Target, Users, Clock } from "lucide-react";
import AnimatedChip from "@/components/ui/animated-chip";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="text-drivi-blue">AI-Powered</span>
                <span className="drivi-gradient-text block">IT Solutions</span>
                <span className="text-gray-700">for Growing Businesses</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Transform your business with smart IT solutions and AI automation. We help small and medium businesses grow through innovative web design, billing software, inventory management, and 24/7 AI-powered support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="drivi-gradient-button text-lg px-8 py-4">
                    <Rocket className="mr-2 h-5 w-5" />
                    Get a Prototype in 48 Hours
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white text-lg px-8 py-4 transition-all duration-300">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Free Consultation
                  </Button>
                </Link>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-drivi-blue">24/7</div>
                  <div className="text-gray-600">Support</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-drivi-blue">48hrs</div>
                  <div className="text-gray-600">Prototype</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-drivi-blue">100+</div>
                  <div className="text-gray-600">Happy Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              {/* Main technology visualization */}
              <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 chip-glow">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                  alt="Modern office with technology" 
                  className="rounded-xl shadow-2xl w-full h-auto"
                />
                
                {/* Floating AI chip elements */}
                <div className="absolute -top-4 -right-4">
                  <AnimatedChip variant="accent" animation="float" icon="chip" />
                </div>
                <div className="absolute -bottom-4 -left-4">
                  <AnimatedChip variant="secondary" animation="bounce" icon="bot" />
                </div>
                <div className="absolute top-1/2 -right-8">
                  <AnimatedChip variant="primary" animation="pulse" icon="brain" size="sm" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="bg-drivi-blue py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="text-white">
              <Target className="h-12 w-12 mx-auto mb-4 text-drivi-orange" />
              <div className="text-4xl font-bold mb-2">300%</div>
              <div className="text-blue-200">Average Revenue Growth</div>
            </div>
            <div className="text-white">
              <Users className="h-12 w-12 mx-auto mb-4 text-drivi-orange" />
              <div className="text-4xl font-bold mb-2">100+</div>
              <div className="text-blue-200">Successful Projects</div>
            </div>
            <div className="text-white">
              <Clock className="h-12 w-12 mx-auto mb-4 text-drivi-orange" />
              <div className="text-4xl font-bold mb-2">48hrs</div>
              <div className="text-blue-200">Fastest Turnaround</div>
            </div>
            <div className="text-white">
              <Phone className="h-12 w-12 mx-auto mb-4 text-drivi-orange" />
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-blue-200">AI-Powered Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-bold text-drivi-blue mb-6">
            Ready to Transform Your <span className="text-drivi-orange">Business?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join 100+ successful businesses who have already experienced explosive growth with our AI-powered solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="drivi-gradient-button-orange text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: 8390388389
              </Button>
            </Link>
            <Link href="/testimonials">
              <Button variant="outline" className="border-2 border-drivi-blue text-drivi-blue hover:bg-drivi-blue hover:text-white text-lg px-10 py-4 transition-all duration-300">
                See Success Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
