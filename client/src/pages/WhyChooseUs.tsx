import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rocket, Cog, Bot, TrendingUp, Plug, Shield, Phone } from "lucide-react";
import { Link } from "wouter";
import AIBackground from "@/components/ui/ai-background";

export default function WhyChooseUs() {
  const differentiators = [
    {
      icon: <Rocket className="h-8 w-8" />,
      title: "Fastest Turnaround",
      description: "Get your prototype ready in just 48 hours. We understand the urgency of growing businesses.",
      borderColor: "border-drivi-blue",
      iconBg: "bg-drivi-blue"
    },
    {
      icon: <Cog className="h-8 w-8" />,
      title: "Customized Solutions",
      description: "No cookie-cutter approaches. Every solution is tailored specifically to your business needs and industry.",
      borderColor: "border-drivi-orange",
      iconBg: "bg-drivi-orange"
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "AI-Powered Support",
      description: "24/7 AI chatbot for instant customer support and intelligent business automation.",
      borderColor: "border-drivi-light-blue",
      iconBg: "bg-drivi-light-blue"
    },
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "Smart Analytics",
      description: "Advanced dashboards and analytics to track your business growth and make data-driven decisions.",
      borderColor: "border-green-500",
      iconBg: "bg-green-500"
    },
    {
      icon: <Plug className="h-8 w-8" />,
      title: "Seamless Integrations",
      description: "Connect with payment gateways, CRM systems, booking platforms, and social media channels.",
      borderColor: "border-purple-500",
      iconBg: "bg-purple-500"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Future-Ready Technology",
      description: "Scalable solutions built with cutting-edge technology that grows with your business.",
      borderColor: "border-yellow-500",
      iconBg: "bg-yellow-500"
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-light py-20 relative">
        <AIBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              Why <span className="text-drivi-orange font-black">Drivi.AI</span>
            </h1>
            <div className="text-left max-w-4xl mx-auto space-y-6">
              <p className="text-lg font-semibold italic text-gray-800 dark:text-gray-200">
                Mission: Helping businesses grow with smart IT & AI solutions
              </p>
              <p className="text-lg text-gray-900 dark:text-gray-100">
                We are an AI-enabled IT services and consulting company that helps businesses grow by designing intelligent, customized websites.
              </p>
              <p className="text-lg text-gray-900 dark:text-gray-100">
                Instead of just creating a digital presence, we understand each client's pain points and build smart solutions — from automation to customer engagement — making technology a true enabler for their growth.
              </p>
              <div className="bg-yellow-100 dark:bg-yellow-900 border-l-4 border-yellow-500 p-6 rounded-lg">
                <p className="text-lg font-bold text-gray-900 dark:text-white">
                  Limited Time Offer: Get your first prototype website absolutely free! Pay only when you love it!
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {differentiators.map((item, index) => (
              <Card key={index} className={`drivi-card ${item.borderColor} hover:shadow-xl transition-all duration-300`}>
                <CardHeader>
                  <div className={`${item.iconBg} rounded-full w-16 h-16 flex items-center justify-center mb-6 text-white`}>
                    {item.icon}
                  </div>
                  <CardTitle className="text-2xl font-bold text-drivi-blue">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="drivi-section-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Drivi.AI vs <span className="text-drivi-orange">Traditional IT Vendors</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-red-50 rounded-2xl p-8 border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-red-600 mb-6">Traditional IT Vendors</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Weeks to months for project delivery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>One-size-fits-all solutions</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Limited support during business hours</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Expensive maintenance contracts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Outdated technology stack</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-2xl p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-green-600 mb-6">Drivi.AI Advantage</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>48-hour prototype delivery</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>100% customized to your business</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>24/7 AI-powered support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Transparent, affordable pricing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Latest AI and cloud technologies</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-center mt-16">
            <Link href="/contact">
              <Button className="drivi-gradient-button-orange text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Experience the Difference - Call Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ROI Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-drivi-blue mb-6">
              Proven <span className="text-drivi-orange">ROI Results</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our clients see measurable returns on their investment within months
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-drivi-blue mb-2">300%</div>
              <div className="text-gray-600">Average Revenue Increase</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-drivi-blue mb-2">70%</div>
              <div className="text-gray-600">Operational Efficiency Gain</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-drivi-blue mb-2">50%</div>
              <div className="text-gray-600">Cost Reduction</div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="text-4xl font-bold text-drivi-blue mb-2">90%</div>
              <div className="text-gray-600">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
