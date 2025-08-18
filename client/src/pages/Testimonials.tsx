import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Star, MessageCircle, TrendingUp } from "lucide-react";
import { Link } from "wouter";

export default function Testimonials() {
  const testimonials = [
    {
      name: "অনির্বাণ চট্টোপাধ্যায় (Anirban Chattopadhyay)",
      business: "Owner, Spice Garden Restaurant, Kolkata",
      initials: "AC",
      rating: 5,
      quote: "Drivi.AI এর billing software আমাদের efficiency 70% বাড়িয়েছে। AI chatbot 24/7 customer queries handle করে, আর আমাদের online orders তিনগুণ হয়েছে!",
      result: "Revenue increased by 300% in 6 months",
      bgColor: "bg-drivi-blue",
      borderColor: "border-drivi-blue"
    },
    {
      name: "প্রিয়া বন্দ্যোপাধ্যায় (Priya Bandyopadhyay)",
      business: "Director, Fashion Junction, Siliguri",
      initials: "PB",
      rating: 5,
      quote: "তাদের inventory management system উৎসবের সময় stock shortage থেকে আমাদের বাঁচিয়েছে। Real-time analytics দিয়ে আরো ভালো purchasing decisions নিতে পারছি।",
      result: "Inventory efficiency improved by 85%",
      bgColor: "bg-drivi-orange",
      borderColor: "border-drivi-orange"
    },
    {
      name: "সৌভিক দাস (Souvik Das)",
      business: "CEO, TechCare Solutions, Durgapur",
      initials: "SD",
      rating: 5,
      quote: "রাম সাহেব ঠিক 48 ঘন্টায় আমাদের website prototype deliver করেছিলেন। AI automation আমাদের পুরো customer onboarding process streamline করে দিয়েছে।",
      result: "Customer acquisition cost reduced by 60%",
      bgColor: "bg-drivi-light-blue",
      borderColor: "border-drivi-light-blue"
    },
    {
      name: "রুমা ঘোষ (Ruma Ghosh)",
      business: "Founder, Ayurvedic Wellness, Howrah",
      initials: "RG",
      rating: 5,
      quote: "যে e-commerce website বানিয়ে দিয়েছে সেটা আমাদের জন্য নতুন market খুলে দিয়েছে। Instagram আর Facebook থেকে direct customers আসছে।",
      result: "Online sales now 40% of total revenue",
      bgColor: "bg-green-500",
      borderColor: "border-green-500"
    },
    {
      name: "অমিত মুখার্জী (Amit Mukhopadhyay)",
      business: "Owner, Digital Print Hub, Asansol",
      initials: "AM",
      rating: 5,
      quote: "24/7 support সত্যিই game-changer। যখনই কোন সমস্যা হয়, তাদের AI chatbot instant solution দেয় আর complex problems ঘন্টার মধ্যে সমাধান হয়ে যায়।",
      result: "Zero downtime for 12 months straight",
      bgColor: "bg-purple-500",
      borderColor: "border-purple-500"
    },
    {
      name: "নীলাদ্রি সরকার (Niladri Sarkar)",
      business: "MD, Eco Furniture Co., Malda",
      initials: "NS",
      rating: 5,
      quote: "আমাদের furniture business এর জন্য একদম perfect customized solution দিয়েছে। Smart booking system আর payment integration customer experience কে seamless করে দিয়েছে।",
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
            <h1 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              Client <span className="text-drivi-orange font-black">Success Stories</span>
            </h1>
            <p className="text-xl text-gray-900 dark:text-gray-100 max-w-3xl mx-auto font-semibold">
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
                      <h4 className="font-black text-drivi-blue text-lg">{testimonial.name}</h4>
                      <p className="text-sm text-gray-900 dark:text-gray-100 font-semibold">{testimonial.business}</p>
                    </div>
                  </div>
                  <div className="flex text-drivi-orange mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-current" />
                    ))}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-900 dark:text-gray-100 italic mb-4 font-medium text-lg">
                    "{testimonial.quote}"
                  </p>
                  <div className="text-sm text-drivi-blue font-bold bg-blue-100 dark:bg-blue-900 p-3 rounded-lg border-2 border-blue-200 dark:border-blue-700">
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
