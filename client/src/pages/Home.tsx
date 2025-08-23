import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Rocket, Calendar, Phone, Target, Users, Clock, Microchip, Brain } from "lucide-react";
import AnimatedChip from "@/components/ui/animated-chip";
import goldenProcessor from "@/assets/golden-processor.png";

export default function Home() {
  return (
    <div>
      {/* Limited Time Offer Banner */}
      <section className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 py-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-300/20 via-orange-300/20 to-red-300/20 animate-pulse"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center bg-red-600 text-white px-4 py-2 rounded-full text-sm font-black mb-2 animate-bounce">
              🔥 LIMITED TIME OFFER 🔥
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-gray-900 mb-2">
              Get your first prototype website absolutely FREE! 
              <span className="text-red-600"> Pay only when you love it!</span>
            </h2>
          </div>
        </div>
      </section>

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
              <div className="bg-orange-100 dark:bg-orange-900 border-2 border-orange-500 p-6 rounded-lg">
                <p className="text-lg text-gray-900 dark:text-gray-100 leading-relaxed font-semibold">
                  Transform your business with smart <strong>AI solutions</strong> and <strong>affordable AI website development</strong>. We help small and medium businesses achieve rapid growth through innovative <strong>web design</strong>, <strong>business automation</strong>, billing software, inventory management, and <strong>24/7 AI-powered support</strong> - all at a <strong>reasonable budget</strong> that ensures maximum ROI.
                </p>
                <p className="text-base text-gray-700 dark:text-gray-300 mt-4 italic">
                  Get professional websites starting from ₹4,999 with <strong>fast prototype delivery</strong> in just 48 hours. No hidden costs, complete transparency.
                </p>
              </div>
              <div className="flex flex-col gap-4 w-full max-w-md">
                <Link href="/contact" className="w-full">
                  <Button className="drivi-gradient-button text-lg px-6 py-4 w-full">
                    <Rocket className="mr-2 h-5 w-5" />
                    Get a Prototype in 48 Hours
                  </Button>
                </Link>
                <Link href="/contact" className="w-full">
                  <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white text-lg px-6 py-4 transition-all duration-300 w-full">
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
                    alt="AI-powered IT solution processor chip - Advanced artificial intelligence technology for business automation and web development services" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold mb-2">AI Processor Technology</h3>
                    <p className="text-yellow-200 font-semibold">Advanced Computing Power</p>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI Consulting & Business Automation Section */}
      <section className="drivi-section-light py-16" id="ai-consulting">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              "Not just an IT Startup, a <span className="text-drivi-orange">Growth Catalyst</span>."
            </h2>
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4">
              Expert <span className="text-drivi-blue">AI Consulting</span> & <span className="text-drivi-orange">Business Automation</span> Services
            </h3>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-lg text-gray-900 dark:text-gray-100">
                At <span className="font-bold text-drivi-blue">Drivi.AI</span>, we specialize in <strong>affordable AI website development</strong> and help businesses grow faster than they ever imagined – by transforming their IT landscape with <span className="font-bold text-drivi-orange">AI-powered solutions</span>, <strong>business automation</strong>, and expert <strong>AI consulting</strong> services.
              </p>
              <p className="text-lg text-gray-900 dark:text-gray-100">
                We go <span className="font-bold">beyond technology delivery</span> – becoming a <span className="font-bold text-drivi-orange">true partner in business growth</span>. From building smart, AI-driven websites with <strong>fast prototype delivery</strong> to optimizing operations, payments, customer engagement, and marketing automation, our <strong>24/7 support AI solutions</strong> are designed to <span className="font-bold">scale your business at lightning speed</span> – all at a <span className="font-bold text-drivi-blue">reasonable budget</span> that ensures maximum ROI.
              </p>
              
              <div className="bg-blue-50 dark:bg-blue-900 p-6 rounded-lg border-l-4 border-blue-500">
                <h4 className="text-xl font-bold text-drivi-blue mb-3">Core AI Solutions & Services:</h4>
                <ul className="space-y-2 text-gray-800 dark:text-gray-200">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <strong>AI Consulting</strong> - Strategic guidance for business automation
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <strong>Web Design</strong> - Professional, responsive websites
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <strong>Business Automation</strong> - Streamline operations with AI
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-2">✓</span>
                    <strong>Fast Prototype Delivery</strong> - 48-hour turnaround
                  </li>
                </ul>
              </div>
            </div>
            <div className="bg-drivi-blue text-white p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Business Services Priority</h3>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-drivi-orange rounded-full flex items-center justify-center text-white font-bold mr-4">1</div>
                  <Link href="/services#ai-consulting" className="text-lg hover:text-drivi-orange transition-colors">
                    <strong>AI Consulting Services</strong> - Strategic automation guidance
                  </Link>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-drivi-orange rounded-full flex items-center justify-center text-white font-bold mr-4">2</div>
                  <Link href="/services#web-design" className="text-lg hover:text-drivi-orange transition-colors">
                    <strong>Custom Web Design Solutions</strong> for Business Growth
                  </Link>
                </div>
                <div className="mt-6">
                  <Link href="/services" className="inline-block bg-drivi-orange hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-bold transition-colors">
                    Explore All Our Services →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="drivi-section-dark py-16" id="business-results">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">
              Proven <span className="text-drivi-orange">Business Growth Results</span>
            </h2>
            <h3 className="text-xl text-gray-300">
              Real metrics from our AI consulting and web design projects
            </h3>
          </div>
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

      {/* Comparison Table Section */}
      <section className="drivi-section-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              Drivi.AI vs <span className="text-red-600">Traditional IT Vendors</span>
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full bg-white dark:bg-gray-800 rounded-2xl shadow-2xl">
              <thead>
                <tr className="bg-drivi-blue text-white">
                  <th className="px-6 py-4 text-left font-bold">Feature / Metric</th>
                  <th className="px-6 py-4 text-center font-bold">Drivi.AI ✅</th>
                  <th className="px-6 py-4 text-center font-bold">Typical Competitors ❌</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                <tr>
                  <td className="px-6 py-4 font-semibold">Site Response Time</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">Superfast ⚡ – response in milliseconds</td>
                  <td className="px-6 py-4 text-center text-red-600">Noticeable lag – seconds of delay</td>
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-900">
                  <td className="px-6 py-4 font-semibold">Site Uptime</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">99.9% uptime – virtually always live ✅</td>
                  <td className="px-6 py-4 text-center text-red-600">Frequent downtimes & maintenance breaks</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">AI-Powered Optimization</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">Built-in chatbots, automation, analytics, personalization</td>
                  <td className="px-6 py-4 text-center text-red-600">Mostly static websites with limited intelligence</td>
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-900">
                  <td className="px-6 py-4 font-semibold">Launch Speed</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">Go live in days (fastest market turnaround)</td>
                  <td className="px-6 py-4 text-center text-red-600">Weeks to months for delivery</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">Pricing</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">Transparent & budget-friendly</td>
                  <td className="px-6 py-4 text-center text-red-600">High upfront costs, hidden charges</td>
                </tr>
                <tr className="bg-gray-50 dark:bg-gray-900">
                  <td className="px-6 py-4 font-semibold">Support & Consulting</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">End-to-end consultative approach – beyond IT</td>
                  <td className="px-6 py-4 text-center text-red-600">Limited to tech delivery, no growth guidance</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 font-semibold">Scalability</td>
                  <td className="px-6 py-4 text-center text-green-600 font-bold">Cloud-ready, future-proof</td>
                  <td className="px-6 py-4 text-center text-red-600">Requires costly upgrades later</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="text-center mt-8">
            <p className="text-lg font-bold text-drivi-blue">
              Punchline Under the Table: "With Drivi.AI, you don't just get a website – you get a lightning-fast, always-on, AI-powered growth partner."
            </p>
          </div>
        </div>
      </section>

      {/* Limited Time Offer Section */}
      <section className="bg-gradient-to-r from-red-600 via-orange-600 to-yellow-500 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm border border-white border-opacity-30">
            <div className="mb-4">
              <span className="inline-block bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold animate-bounce">
                🔥 LIMITED TIME OFFER 🔥
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Get Your Professional Website Today!
            </h2>
            <p className="text-xl text-white font-bold mb-6">
              Static Website Starting at Just ₹4,999/-
            </p>
            <div className="bg-white bg-opacity-90 rounded-xl p-6 mb-6">
              <h3 className="text-2xl font-black text-gray-900 mb-4">What You Get:</h3>
              <ul className="text-left text-gray-800 space-y-2 font-semibold max-w-md mx-auto">
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Professional responsive design
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Mobile-optimized layout
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Fast loading & SEO ready
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  Contact forms & business info
                </li>
                <li className="flex items-center">
                  <span className="text-green-500 mr-3">✓</span>
                  3 months free support
                </li>
              </ul>
            </div>
            <div className="text-white font-bold text-lg mb-6">
              <span className="line-through opacity-70">₹15,000</span> 
              <span className="text-3xl ml-4">₹4,999/-</span>
              <div className="text-sm mt-2">No Hidden Costs • Complete Transparency</div>
            </div>
            <Link href="/contact">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-xl px-12 py-6 font-black rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
                🚀 Claim This Offer Now!
              </Button>
            </Link>
            <p className="text-white text-sm mt-4 opacity-90">
              * Offer valid for new customers only. Limited time availability.
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
            Ready to Work with <span className="text-drivi-orange font-black">Drivi.AI Team?</span>
          </h2>
          <p className="text-xl text-gray-900 dark:text-gray-100 mb-8 max-w-2xl mx-auto font-semibold">
            Get a personal consultation with our founder and see how we can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="drivi-gradient-button text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Schedule Free AI Consulting Call
              </Button>
            </Link>
            <Link href="/testimonials">
              <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white text-lg px-10 py-4 transition-all duration-300">
                View Client Success Stories
              </Button>
            </Link>
          </div>
          <div className="mt-8 space-y-4">
            <p className="text-lg text-gray-900 dark:text-gray-100 font-semibold">
              Ready to transform your business with AI solutions?
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm">
              <Link href="/about" className="text-drivi-blue hover:text-drivi-orange font-semibold transition-colors">
                Learn About Our AI Expertise →
              </Link>
              <Link href="/faq" className="text-drivi-blue hover:text-drivi-orange font-semibold transition-colors">
                View Frequently Asked Questions →
              </Link>
              <Link href="/why-choose-us" className="text-drivi-blue hover:text-drivi-orange font-semibold transition-colors">
                Why Choose Drivi.AI →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
