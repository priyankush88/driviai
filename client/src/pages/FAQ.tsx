import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, ChevronUp, Phone } from "lucide-react";
import { Link } from "wouter";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev => 
      prev.includes(index) 
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqItems: FAQItem[] = [
    {
      question: "Is this too expensive for a small business like mine?",
      answer: "We understand budget constraints. Our solutions are designed to be cost-effective with flexible payment plans. Most clients see ROI within 3-6 months through increased efficiency and new revenue streams. We offer free consultations to show you exactly how our solutions will pay for themselves."
    },
    {
      question: "I'm not tech-savvy. Will I be able to use these systems?",
      answer: "Absolutely! We design user-friendly interfaces that anyone can use. We provide comprehensive training, detailed documentation, and 24/7 AI-powered support. Many of our successful clients started with zero technical knowledge but now manage their systems confidently."
    },
    {
      question: "How long will it take to implement? I can't afford downtime.",
      answer: "We pride ourselves on the fastest turnaround in the industry. Prototypes are ready in 48 hours, and full implementation typically takes 1-2 weeks. We work around your schedule to minimize disruption, often implementing systems during off-hours or holidays to ensure zero downtime for your business."
    },
    {
      question: "Do I really need to go digital? My current methods work fine.",
      answer: "While traditional methods may work, digital solutions multiply your efficiency and reach. Our clients typically see 200-400% growth in revenue within the first year. Digital tools help you serve more customers, reduce manual errors, provide better customer service, and scale your business without proportionally increasing costs."
    },
    {
      question: "How secure is my business data with your systems?",
      answer: "Security is our top priority. We use enterprise-grade encryption, regular security audits, secure cloud hosting with backup systems, and comply with all data protection regulations. Your data is more secure with our systems than traditional paper-based methods, and you have complete control over access permissions."
    },
    {
      question: "What if I need changes or support after implementation?",
      answer: "We provide 24/7 ongoing support through our AI chatbot and human experts. Changes and updates are part of our service - we're your long-term digital partner, not just a one-time vendor. We also provide regular system updates, performance optimization, and new features as your business grows."
    },
    {
      question: "Can your solutions integrate with my existing systems?",
      answer: "Yes! Our solutions are designed to integrate seamlessly with existing payment gateways, CRM systems, accounting software, and other business tools. We conduct a thorough assessment during consultation to ensure smooth integration without disrupting your current workflows."
    },
    {
      question: "What happens if the AI chatbot can't solve a customer's problem?",
      answer: "Our AI chatbot is designed to handle 80% of common queries instantly. For complex issues, it seamlessly transfers the conversation to our human support team. We also continuously train the AI based on new scenarios to improve its capabilities over time."
    },
    {
      question: "Do you provide training for my staff?",
      answer: "Absolutely! We provide comprehensive training for your entire team, including video tutorials, live training sessions, user manuals, and ongoing support. We ensure everyone is comfortable using the new systems before going live."
    },
    {
      question: "What if my business grows? Will your solutions scale?",
      answer: "Our solutions are built to scale with your business. Whether you're adding new locations, products, or services, our systems can grow with you. We use cloud-based infrastructure that can handle increased traffic and transactions without performance issues."
    }
  ];

  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-dark py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
              Frequently Asked <span className="text-drivi-orange font-black">Questions</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto font-semibold">
              Addressing common concerns about digital transformation for small businesses
            </p>
          </div>

          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <Card key={index} className="bg-white shadow-lg hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6">
                  <div 
                    className="flex justify-between items-center cursor-pointer"
                    onClick={() => toggleItem(index)}
                  >
                    <h3 className="text-xl font-black text-drivi-blue pr-4">{item.question}</h3>
                    {openItems.includes(index) ? (
                      <ChevronUp className="h-6 w-6 text-drivi-orange flex-shrink-0" />
                    ) : (
                      <ChevronDown className="h-6 w-6 text-drivi-orange flex-shrink-0" />
                    )}
                  </div>
                  {openItems.includes(index) && (
                    <div className="mt-4 text-gray-900 dark:text-gray-100 leading-relaxed font-medium">
                      {item.answer}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-drivi-blue mb-6">
            Still Have <span className="text-drivi-orange">Questions?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Our team is here to help! Get personalized answers to your specific business needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="drivi-gradient-button text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Call for Instant Answers: 8390388389
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white text-lg px-10 py-4 transition-all duration-300">
                Schedule Free Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Common Concerns Section */}
      <section className="drivi-section-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Addressing Your <span className="text-drivi-orange">Biggest Concerns</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-drivi-blue rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Cost Concerns</h3>
              <p className="text-gray-300">
                Our solutions pay for themselves within months through increased efficiency and revenue growth.
              </p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-drivi-orange rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Technical Difficulty</h3>
              <p className="text-gray-300">
                User-friendly interfaces designed for non-technical users with comprehensive training and support.
              </p>
            </div>

            <div className="bg-gray-800 rounded-2xl p-8 text-center">
              <div className="bg-drivi-light-blue rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                <Phone className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Implementation Time</h3>
              <p className="text-gray-300">
                48-hour prototypes and minimal downtime implementation designed around your schedule.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
