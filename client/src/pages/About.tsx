import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, Award, Users, Lightbulb, GraduationCap } from "lucide-react";
import { Link } from "wouter";
import AIBackground from "@/components/ui/ai-background";
import businessPoster from "@assets/generated_images/AI_business_operations_poster_0bef7519.png";

export default function About() {
  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
              AI-Powered <span className="text-drivi-orange font-black">Business Solutions</span>
            </h1>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto font-semibold">
              Transforming businesses across industries with intelligent automation and digital solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="relative">
              {/* AI Business Operations Poster */}
              <div className="bg-gradient-to-br from-drivi-blue to-drivi-light-blue rounded-2xl p-6 text-center shadow-2xl mt-0">
                <div className="w-full max-w-lg h-80 mx-auto rounded-xl mb-6 overflow-hidden border-4 border-white shadow-xl">
                  <img 
                    src={businessPoster} 
                    alt="AI-Powered Business Operations" 
                    className="w-full h-full object-cover animate-pulse-slow hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-white text-xl font-bold mb-2">
                  AI-Driven Business Solutions
                </div>
                <div className="text-blue-200 text-base">
                  Transforming Industries with Intelligence
                </div>
              </div>
              
              {/* Professional decorative elements */}
              <div className="absolute -top-4 -right-4">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl shadow-lg flex items-center justify-center animate-float">
                  <Award className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 rounded-xl shadow-lg flex items-center justify-center animate-bounce">
                  <Lightbulb className="h-6 w-6 text-white" />
                </div>
              </div>
              <div className="absolute top-1/2 -right-8">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg shadow-lg flex items-center justify-center animate-pulse">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
              </div>
            </div>

            <div className="text-white space-y-6">
              <h2 className="text-4xl font-black">Meet Our <span className="text-drivi-orange">Experienced Founders</span></h2>
              
              <div className="space-y-4 text-lg text-gray-100 font-medium">
                <p>
                  Our founders bring nearly two decades of combined experience in AI, technology innovation, and business transformation. Having worked with industry leaders across banking, fintech, and enterprise software, they understand the real challenges small and medium businesses face in today's digital landscape.
                </p>
                <p>
                  With extensive expertise from organizations like ICICI, HSBC Technologies, Finastra, and Wipro Technologies, our leadership team has mastered the art of translating complex AI solutions into practical, profitable business tools. This deep industry knowledge allows us to deliver solutions that actually work for your specific business needs.
                </p>
                <p>
                  At Drivi.AI, we don't just build software - we create intelligent business partnerships. Our founders' vision is to make advanced AI technology accessible and affordable for businesses of all sizes, helping you compete with larger enterprises using the same cutting-edge tools they rely on.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-6">
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-drivi-orange">20+</div>
                    <div className="text-sm text-gray-400">Years Experience</div>
                  </CardContent>
                </Card>
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-4 text-center">
                    <div className="text-3xl font-bold text-drivi-orange">100+</div>
                    <div className="text-sm text-gray-400">Businesses Helped</div>
                  </CardContent>
                </Card>
              </div>

              <div className="pt-6 flex space-x-4">
                <a href="mailto:drivi.ai@outlook.com">
                  <Button className="drivi-gradient-button-orange">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Ram
                  </Button>
                </a>
                <a href="tel:9832208259">
                  <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white transition-all duration-300">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Direct
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the Team Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-drivi-blue mb-6">
              About the <span className="text-drivi-orange font-black">Team</span>
            </h2>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl border-2 border-drivi-blue">
            <div className="space-y-6 text-lg text-gray-900 dark:text-gray-100 leading-relaxed">
              <p>
                At Drivi.AI, our strength lies in our young, passionate, and energetic team of analysts, architects, developers, testers, and support specialists. United by a shared vision, we thrive on the strong essence of innovation and agility that defines Drivi.AI.
              </p>
              <p>
                We don't just build IT solutions—we cultivate a culture of growth, collaboration, and customer success. Every member of our team is encouraged to challenge limits, embrace new ideas, and bring their best to the table.
              </p>
              <p>
                With this drive, our team is not only solving today's business challenges but also shaping the future of digital transformation. As we continue to scale, we look forward to an era of exponential growth—for Drivi.AI, our people, and the businesses we empower.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-drivi-blue mb-2">Collaborative Culture</h3>
                <p className="text-gray-700 dark:text-gray-300">United by shared vision and innovation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-drivi-orange mb-2">Innovation First</h3>
                <p className="text-gray-700 dark:text-gray-300">Challenging limits and embracing new ideas</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-green-600 mb-2">Excellence Driven</h3>
                <p className="text-gray-700 dark:text-gray-300">Shaping the future of digital transformation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-drivi-blue mb-6">
              Our <span className="text-drivi-orange font-black">Mission & Vision</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <Card className="drivi-card border-drivi-blue">
              <CardContent className="p-8">
                <div className="bg-drivi-blue rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Lightbulb className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-drivi-blue mb-4">Our Mission</h3>
                <p className="text-gray-900 dark:text-gray-100 text-lg leading-relaxed font-medium">
                  To empower small and medium businesses with AI-powered technology solutions that are accessible, affordable, and transformative. We believe every business deserves the tools to compete in the digital age.
                </p>
              </CardContent>
            </Card>

            <Card className="drivi-card border-drivi-orange">
              <CardContent className="p-8">
                <div className="bg-drivi-orange rounded-full w-16 h-16 flex items-center justify-center mb-6">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-black text-drivi-blue mb-4">Our Vision</h3>
                <p className="text-gray-900 dark:text-gray-100 text-lg leading-relaxed font-medium">
                  To become the leading AI-powered IT solutions provider for SMBs across India, known for our lightning-fast delivery, personalized approach, and measurable business results.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="drivi-section-dark py-20 relative">
        <AIBackground />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-6">
              Our <span className="text-drivi-orange">Core Values</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center text-white">
              <div className="bg-drivi-blue rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Users className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Customer-Centric</h3>
              <p className="text-gray-300">
                Every decision we make is guided by what's best for our clients' business growth and success.
              </p>
            </div>

            <div className="text-center text-white">
              <div className="bg-drivi-orange rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Continuous Learning</h3>
              <p className="text-gray-300">
                We stay ahead of technology trends to bring the latest innovations to our clients.
              </p>
            </div>

            <div className="text-center text-white">
              <div className="bg-drivi-light-blue rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
                <Award className="h-10 w-10" />
              </div>
              <h3 className="text-2xl font-bold mb-4">Excellence</h3>
              <p className="text-gray-300">
                We deliver exceptional quality in every project, no matter how big or small.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-drivi-blue mb-6">
            Ready to Work with <span className="text-drivi-orange">Drivi.AI Team?</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Get a personal consultation with our founder and see how we can transform your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <Button className="drivi-gradient-button text-lg px-10 py-4">
                <Phone className="mr-2 h-5 w-5" />
                Schedule Call with Drivi.AI Team
              </Button>
            </Link>
            <Link href="/testimonials">
              <Button variant="outline" className="border-2 border-drivi-orange text-drivi-orange hover:bg-drivi-orange hover:text-white text-lg px-10 py-4 transition-all duration-300">
                See What Clients Say
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
