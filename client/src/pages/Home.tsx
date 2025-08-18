import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Phone, Target, Users, Clock, Microchip, Brain } from "lucide-react";
import AnimatedChip from "@/components/ui/animated-chip";
import goldenProcessor from "@/assets/golden-processor.png";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
                <span className="text-drivi-blue font-black">AI-Powered</span>
                <span className="drivi-gradient-text block">IT Solutions</span>
                <span className="text-gray-900 dark:text-gray-100 font-black">for Growing Businesses</span>
              </h1>
              <p className="text-xl text-gray-900 dark:text-gray-100 leading-relaxed font-semibold">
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
                <div className="text-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border-2 border-blue-200 dark:border-blue-600">
                  <div className="text-3xl font-black text-drivi-blue">24/7</div>
                  <div className="text-gray-900 dark:text-gray-100 font-bold">Support</div>
                </div>
                <div className="text-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border-2 border-orange-200 dark:border-orange-600">
                  <div className="text-3xl font-black text-drivi-orange">48hrs</div>
                  <div className="text-gray-900 dark:text-gray-100 font-bold">Prototype</div>
                </div>
                <div className="text-center bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border-2 border-blue-200 dark:border-blue-600">
                  <div className="text-3xl font-black text-drivi-blue">100+</div>
                  <div className="text-gray-900 dark:text-gray-100 font-bold">Happy Clients</div>
                </div>
              </div>
            </div>
            <div className="relative">
              {/* Main technology visualization with AI chips */}
              <div className="relative bg-gradient-to-r from-amber-600 to-orange-600 rounded-2xl p-8 golden-glow border-4 border-yellow-500">
                <div className="relative rounded-xl shadow-2xl w-full h-64 overflow-hidden">
                  <img 
                    src={goldenProcessor} 
                    alt="Advanced AI Processor with Golden Light Effects" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  <div className="absolute top-0 left-0 right-0 p-6">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-300 rounded-lg shadow-lg flex items-center justify-center animate-pulse">
                      <svg className="w-6 h-6 text-yellow-800" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">AI Processor Technology</h3>
                    <p className="text-yellow-200 font-semibold">Advanced Computing Power</p>
                  </div>
                </div>
                
                {/* Floating AI chip elements */}
                <div className="absolute -top-6 -right-6">
                  <AnimatedChip variant="accent" animation="float" icon="chip" size="lg" />
                </div>
                <div className="absolute -bottom-6 -left-6">
                  <AnimatedChip variant="secondary" animation="bounce" icon="bot" size="lg" />
                </div>
                <div className="absolute top-1/4 -right-8">
                  <AnimatedChip variant="primary" animation="pulse" icon="brain" size="md" />
                </div>
                <div className="absolute bottom-1/4 -left-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-float chip-glow flex items-center justify-center">
                    <Microchip className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="absolute top-1/2 right-0 transform translate-x-1/2">
                  <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full animate-pulse chip-glow flex items-center justify-center">
                    <Brain className="h-10 w-10 text-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="drivi-section-dark py-16">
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
          <h2 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
            Ready to Transform Your <span className="text-drivi-orange font-black">Business?</span>
          </h2>
          <p className="text-xl text-gray-900 dark:text-gray-100 mb-8 max-w-2xl mx-auto font-semibold">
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
