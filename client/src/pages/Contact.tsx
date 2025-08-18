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
    // TODO: Implement form submission logic
    toast({
      title: "Message Sent!",
      description: "Thank you for your message! We will get back to you within 2 hours.",
    });
    setFormData({
      name: "",
      email: "",
      phone: "",
      businessType: "",
      message: ""
    });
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
            <Card className="shadow-xl">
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
                    <Mail className="mr-2 h-5 w-5" />
                    Send Message & Get Free Consultation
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
                      <p className="text-blue-100">8390388389</p>
                      <p className="text-sm text-blue-200">Available 24/7 for urgent issues</p>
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
                  <a href="tel:8390388389">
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
