import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, MessageCircle, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Anirban Chatterjee",
      business: "Owner, Spice Garden Restaurant",
      initials: "AC",
      rating: 5,
      quote: "Drivi.AI's billing software increased our efficiency by 70%. The AI chatbot handles customer queries 24/7, and our online orders have tripled!",
      result: "Revenue increased by 300% in 6 months",
      bgColor: "bg-drivi-blue",
      borderColor: "border-drivi-blue"
    },
    {
      name: "Priya Banerjee",
      business: "Director, Fashion Junction",
      initials: "PB",
      rating: 5,
      quote: "The inventory management system saved us from stockouts during festivals. Real-time analytics helped us make better purchasing decisions.",
      result: "Inventory efficiency improved by 85%",
      bgColor: "bg-drivi-orange",
      borderColor: "border-drivi-orange"
    },
    {
      name: "Souvik Das",
      business: "CEO, TechCare Solutions",
      initials: "SD",
      rating: 5,
      quote: "Ram delivered our website prototype in exactly 48 hours as promised. The AI automation has streamlined our entire customer onboarding process.",
      result: "Customer acquisition cost reduced by 60%",
      bgColor: "bg-drivi-light-blue",
      borderColor: "border-drivi-light-blue"
    },
    {
      name: "Ruma Ghosh",
      business: "Founder, Ayurvedic Wellness",
      initials: "RG",
      rating: 5,
      quote: "The e-commerce website they built has opened new markets for us. Social media integration brings customers directly from Instagram and Facebook.",
      result: "Online sales now 40% of total revenue",
      bgColor: "bg-green-500",
      borderColor: "border-green-500"
    },
    {
      name: "Amit Mukherjee",
      business: "Owner, Digital Print Hub",
      initials: "AM",
      rating: 5,
      quote: "24/7 support is a game-changer. Whenever we face any issue, their AI chatbot provides instant solutions, and complex problems are resolved within hours.",
      result: "Zero downtime for 12 months straight",
      bgColor: "bg-purple-500",
      borderColor: "border-purple-500"
    },
    {
      name: "Niladri Sarkar",
      business: "MD, Eco Furniture Co.",
      initials: "NS",
      rating: 5,
      quote: "Their customized solution perfectly fits our furniture business. The smart booking system and payment integration made customer experience seamless.",
      result: "Customer satisfaction score: 98%",
      bgColor: "bg-yellow-500",
      borderColor: "border-yellow-500"
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-drivi-blue mb-6">
              Client <span className="text-drivi-orange">Success Stories</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real businesses, real results - see how Drivi.AI has transformed operations across Bengal
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`drivi-card ${testimonial.borderColor} hover:shadow-xl transition-all duration-300`}>
                <CardHeader>
                  <div className="flex items-center mb-6">
                    <div className={`w-12 h-12 ${testimonial.bgColor} rounded-full flex items-center justify-center text-white font-bold`}>
                      {testimonial.initials}
                    </div>
                    <div className="ml-4">
                      <h4 className="font-bold text-drivi-blue">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.business}</p>
                    </div>
                  </div>
                  <div className="flex text-drivi-orange mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 italic mb-4">
                    "{testimonial.quote}"
                  </p>
                  <div className="text-sm text-drivi-blue font-semibold bg-blue-50 p-3 rounded-lg">
                    <TrendingUp className="h-4 w-4 inline mr-2" />
                    {testimonial.result}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/contact">
              <Button className="drivi-gradient-button text-lg px-10 py-4">
                <MessageCircle className="mr-2 h-5 w-5" />
                Join Our Success Stories
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="drivi-section-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Success <span className="text-drivi-orange">By Numbers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="text-4xl font-bold text-drivi-orange mb-2">100+</div>
              <div className="text-gray-300">Happy Clients</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="text-4xl font-bold text-drivi-orange mb-2">300%</div>
              <div className="text-gray-300">Average Growth</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="text-4xl font-bold text-drivi-orange mb-2">98%</div>
              <div className="text-gray-300">Satisfaction Rate</div>
            </div>
            <div className="bg-gray-800 rounded-2xl p-8">
              <div className="text-4xl font-bold text-drivi-orange mb-2">24/7</div>
              <div className="text-gray-300">Support Available</div>
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-drivi-blue mb-6">
              Before & After <span className="text-drivi-orange">Drivi.AI</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div className="bg-red-50 rounded-2xl p-8 border-l-4 border-red-500">
              <h3 className="text-2xl font-bold text-red-600 mb-6">Before Drivi.AI</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Manual billing and inventory tracking</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Lost customers due to poor online presence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>No 24/7 customer support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Limited business insights and analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-500 mr-3 mt-1">✗</span>
                  <span>Struggling to compete with larger businesses</span>
                </li>
              </ul>
            </div>

            <div className="bg-green-50 rounded-2xl p-8 border-l-4 border-green-500">
              <h3 className="text-2xl font-bold text-green-600 mb-6">After Drivi.AI</h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Automated billing with AI-powered insights</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Professional websites driving online sales</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>AI chatbots providing instant support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Real-time analytics and business intelligence</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-500 mr-3 mt-1">✓</span>
                  <span>Competing effectively in the digital marketplace</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
