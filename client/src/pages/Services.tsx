import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Palette, Receipt, Package, Brain, Check, Phone } from "lucide-react";
import aiConsultingImage from "@assets/image_1755573326616.png";
import webDesignImage from "@assets/generated_images/Bright_web_design_workspace_c60a296e.png";
import billingImage from "@assets/generated_images/Bright_billing_software_interface_b79a3474.png";
import mobileAppImage from "@assets/generated_images/Bright_mobile_app_development_05a5f873.png";
import driviLogo from "@assets/Logo_1755574066827.jpg";
import { Link } from "wouter";
import AIBackground from "@/components/ui/ai-background";

export default function Services() {
  const services = [
    {
      icon: <Brain className="h-8 w-8" />,
      title: "AI Consulting",
      description: "Transform your business with AI automation, chatbots, and intelligent workflows tailored to your industry.",
      image: aiConsultingImage,
      features: ["AI Chatbots", "Process Automation", "Predictive Analytics"],
      borderColor: "border-purple-600",
      iconBg: "bg-purple-600"
    },
    {
      icon: <Palette className="h-8 w-8" />,
      title: "Web Design & Digital Marketing",
      description: "Modern, responsive websites with integrated SEO and digital marketing strategies that convert visitors into customers.",
      image: webDesignImage,
      features: ["Responsive Design", "SEO Optimized", "Digital Marketing", "E-commerce Ready"],
      borderColor: "border-drivi-blue",
      iconBg: "bg-drivi-blue"
    },
    {
      icon: <Receipt className="h-8 w-8" />,
      title: "Billing Software & Inventory Management",
      description: "Integrated billing and inventory solutions with payment gateway integration, GST compliance, real-time tracking, and smart analytics.",
      image: billingImage,
      features: ["GST Compliant", "Real-time Tracking", "Auto Reminders", "Smart Analytics"],
      borderColor: "border-drivi-orange",
      iconBg: "bg-drivi-orange"
    },
    {
      icon: <Package className="h-8 w-8" />,
      title: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android with modern UI/UX design and seamless performance.",
      image: mobileAppImage,
      features: ["iOS & Android", "Cross-Platform", "Modern UI/UX", "Performance Optimized"],
      borderColor: "border-drivi-light-blue",
      iconBg: "bg-drivi-light-blue"
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-dark py-20 relative">
        <AIBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-8">
              <img 
                src={driviLogo} 
                alt="Drivi.AI Logo" 
                className="w-16 h-16 object-contain mr-4"
              />
              <h1 className="text-4xl md:text-5xl font-black text-white">
                Our <span className="text-drivi-orange font-black">Services</span>
              </h1>
            </div>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto font-semibold">
              Comprehensive AI-powered IT solutions designed to accelerate your business growth
            </p>
          </div>
        </div>
      </section>

      {/* Exclusive Offer Section - Above Main Services */}
      <section className="bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white bg-opacity-95 rounded-3xl p-10 text-center shadow-2xl border-4 border-white relative overflow-hidden">
            <div className="mb-6">
              <span className="inline-block bg-yellow-400 text-purple-800 px-6 py-3 rounded-full text-lg font-black animate-bounce shadow-lg">
                🎯 EXCLUSIVE WEB OFFER 🎯
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black mb-4 text-gray-900">
              Limited Time Introductory Pricing!
            </h2>
            <div className="mb-4">
              <p className="text-lg font-bold text-purple-800 bg-yellow-200 inline-block px-4 py-2 rounded-full">
                🪔 Boost your Business in this Diwali and stay ahead 🪔
              </p>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-8 mb-6 border-2 border-purple-200">
              <div className="mb-4">
                <h3 className="text-2xl font-black text-purple-700 mb-4">Static Website Package</h3>
                <div className="text-center">
                  <span className="text-5xl font-black text-red-600">₹4,999/-</span>
                  <span className="text-xl text-gray-600 ml-3 line-through">₹15,000</span>
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6 text-left">
                <div>
                  <h4 className="font-bold text-purple-700 mb-3 text-lg">✨ What's Included:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <span className="text-green-500 mr-2">•</span>
                      Professional responsive design
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-2">•</span>
                      Mobile & tablet optimization
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-2">•</span>
                      Fast loading speed
                    </li>
                    <li className="flex items-center">
                      <span className="text-green-500 mr-2">•</span>
                      SEO-ready structure
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold text-purple-700 mb-3 text-lg">🎁 Free Bonuses:</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center">
                      <span className="text-orange-500 mr-2">•</span>
                      Contact forms & integration
                    </li>
                    <li className="flex items-center">
                      <span className="text-orange-500 mr-2">•</span>
                      3 months free support
                    </li>
                    <li className="flex items-center">
                      <span className="text-orange-500 mr-2">•</span>
                      Business email setup
                    </li>
                    <li className="flex items-center">
                      <span className="text-orange-500 mr-2">•</span>
                      Google Analytics setup
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="text-2xl font-bold mb-6 text-purple-700">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-full inline-block">
                🚫 NO HIDDEN COSTS • 100% TRANSPARENT PRICING 🚫
              </div>
            </div>
            <Link href="/contact">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-xl px-16 py-6 font-black rounded-full shadow-2xl transform hover:scale-110 transition-all duration-300 border-4 border-white">
                🚀 Get Started for ₹4,999 Only!
              </Button>
            </Link>
            <p className="text-gray-600 text-sm mt-4">
              ⏰ Limited time offer • New customers only • Call 9832208259 to claim
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              Our <span className="text-drivi-orange font-black">AI-Powered Services</span>
            </h2>
            <p className="text-xl text-gray-900 dark:text-gray-100 max-w-3xl mx-auto font-semibold">
              Comprehensive AI-powered IT solutions designed to accelerate your business growth
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className={`drivi-card ${service.borderColor} hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}>
                <CardHeader>
                  <img 
                    src={service.image} 
                    alt={`${service.title} AI technology`} 
                    className="rounded-lg mb-6 w-full h-48 object-cover"
                  />
                  <div className={`${service.iconBg} rounded-full w-16 h-16 flex items-center justify-center mb-6 text-white`}>
                    {service.icon}
                  </div>
                  <CardTitle className="text-2xl font-black text-drivi-blue">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-900 dark:text-gray-100 mb-6 font-medium">{service.description}</p>
                  <ul className="text-sm text-gray-900 dark:text-gray-100 space-y-2 font-medium">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="h-4 w-4 text-drivi-orange mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Limited Time Offer Banner */}
          <div className="mt-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-center text-white shadow-2xl">
            <div className="mb-4">
              <span className="inline-block bg-yellow-400 text-red-600 px-4 py-2 rounded-full text-sm font-black animate-pulse">
                ⚡ FLASH OFFER ⚡
              </span>
            </div>
            <h3 className="text-2xl font-black mb-4">Limited Time Introductory Offer!</h3>
            <p className="text-xl font-bold mb-4">Static Website Just ₹4,999/-</p>
            <p className="text-lg mb-6">Professional • Responsive • SEO Ready • No Hidden Costs</p>
            <Link href="/contact">
              <Button className="bg-white text-red-600 hover:bg-gray-100 text-lg px-10 py-4 font-black rounded-full shadow-xl">
                Get Started Today!
              </Button>
            </Link>
          </div>

          <div className="text-center mt-8">
            <Link href="/contact">
              <Button className="drivi-gradient-button-orange text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: 9832208259
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-drivi-blue mb-12">
            What Makes Our Services <span className="text-drivi-orange">Special?</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-drivi-blue rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-drivi-blue mb-4">AI-Powered</h3>
              <p className="text-gray-600">
                Every solution is enhanced with artificial intelligence to automate processes and provide intelligent insights.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-drivi-orange rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Receipt className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-drivi-blue mb-4">Integrated Solutions</h3>
              <p className="text-gray-600">
                All our services work together seamlessly, providing a unified ecosystem for your business operations.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-drivi-light-blue rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-drivi-blue mb-4">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock support through AI chatbots and human experts to ensure your business never stops.
              </p>
            </div>
          </div>


        </div>
      </section>
    </div>
  );
}
