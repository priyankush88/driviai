import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Phone, Mail, Clock, Gift, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    businessType: "",
    message: ""
  });
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Create WhatsApp message with form data
    const message = encodeURIComponent(`Hi! I'm interested in Drivi.AI services.

Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}
Business Type: ${formData.businessType}
Requirements: ${formData.message}

I would like to get a free consultation. Please contact me!`);
    
    // Create WhatsApp link
    const whatsappLink = `https://wa.me/919832208259?text=${message}`;
    
    // Open WhatsApp
    window.open(whatsappLink, '_blank');
    
    toast({
      title: "Redirecting to WhatsApp",
      description: "You're being redirected to WhatsApp to continue the conversation with our team!",
    });
    
    // Clear form after a short delay
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        businessType: "",
        message: ""
      });
    }, 1000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div>
      {/* Header Section */}
      <section className="drivi-section-light py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-black text-drivi-blue mb-6">
              Get Started <span className="text-drivi-orange font-black">Today</span>
            </h1>
            <p className="text-xl text-gray-900 dark:text-gray-100 max-w-3xl mx-auto font-semibold">
              Ready to transform your business? Contact us for a free consultation and prototype
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card id="contact-form" className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-drivi-blue">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                      required
                      className="mt-2"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="businessType" className="text-sm font-medium text-gray-700">Business Type</Label>
                    <Select value={formData.businessType} onValueChange={(value) => handleInputChange("businessType", value)}>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Select your business type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="restaurant">Restaurant/Food Service</SelectItem>
                        <SelectItem value="retail">Retail/E-commerce</SelectItem>
                        <SelectItem value="healthcare">Healthcare/Wellness</SelectItem>
                        <SelectItem value="education">Education/Training</SelectItem>
                        <SelectItem value="manufacturing">Manufacturing</SelectItem>
                        <SelectItem value="services">Professional Services</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="message" className="text-sm font-medium text-gray-700">Tell us about your requirements</Label>
                    <Textarea
                      id="message"
                      rows={4}
                      placeholder="Describe your business needs and challenges..."
                      value={formData.message}
                      onChange={(e) => handleInputChange("message", e.target.value)}
                      className="mt-2"
                    />
                  </div>
                  
                  <Button type="submit" className="w-full drivi-gradient-button text-lg py-4">
                    <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.487"/>
                    </svg>
                    Chat on WhatsApp & Get Free Consultation
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card className="bg-drivi-blue text-white">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-drivi-orange rounded-full p-3 mr-4">
                      <Phone className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Phone</h4>
                      <p className="text-blue-100">9832208259 | 9614400500</p>
                      <p className="text-sm text-blue-200">Available 24/7 for urgent issues</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-[#25D366] rounded-full p-3 mr-4">
                      <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.487"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">WhatsApp</h4>
                      <p className="text-blue-100">9832208259</p>
                      <p className="text-sm text-blue-200">Chat with founder directly</p>
                      <a href="https://wa.me/919832208259" target="_blank" rel="noopener noreferrer" className="inline-block mt-2">
                        <Button size="sm" className="bg-[#25D366] hover:bg-green-600">
                          Chat Now
                        </Button>
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-drivi-orange rounded-full p-3 mr-4">
                      <Mail className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Email</h4>
                      <p className="text-blue-100">drivi.ai@outlook.com</p>
                      <p className="text-sm text-blue-200">We respond within 2 hours</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-drivi-orange rounded-full p-3 mr-4">
                      <Clock className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Business Hours</h4>
                      <p className="text-blue-100">24/7 Support Available</p>
                      <p className="text-sm text-blue-200">AI chatbot + Human experts</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Special Offers */}
              <Card className="bg-gradient-to-r from-drivi-orange to-red-500 text-white">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold">Limited Time Offers</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <Gift className="mr-3 h-5 w-5 text-yellow-300" />
                      <span>Free prototype in 48 hours</span>
                    </div>
                    <div className="flex items-center">
                      <Gift className="mr-3 h-5 w-5 text-yellow-300" />
                      <span>30% discount on first project</span>
                    </div>
                    <div className="flex items-center">
                      <Gift className="mr-3 h-5 w-5 text-yellow-300" />
                      <span>3 months free maintenance</span>
                    </div>
                    <div className="flex items-center">
                      <Gift className="mr-3 h-5 w-5 text-yellow-300" />
                      <span>Free AI chatbot setup</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="bg-red-50 border border-red-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <AlertCircle className="h-6 w-6 text-red-500 mr-3" />
                    <h4 className="font-bold text-red-700">Need Immediate Help?</h4>
                  </div>
                  <p className="text-red-600 mb-4">For urgent technical issues or emergencies</p>
                  <a href="tel:9832208259">
                    <Button className="bg-red-500 hover:bg-red-600 text-white">
                      <Phone className="mr-2 h-4 w-4" />
                      Call Emergency Line
                    </Button>
                  </a>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
