import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, ChevronDown } from "lucide-react";
import driviLogo from "@/assets/drivi-logo.jpg";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Welcome to Ask Drivi.AI! I'm your AI assistant ready to help with web design, billing software, inventory management, and AI consulting. How can I assist you today?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScroll = () => {
    const container = messagesContainerRef.current;
    if (container) {
      const { scrollTop, scrollHeight, clientHeight } = container;
      const isAtBottom = scrollTop + clientHeight >= scrollHeight - 50;
      setShowScrollButton(!isAtBottom && messages.length > 3);
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const container = messagesContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, [messages]);

  const botResponses = {
    greetings: [
      "Hello! Welcome to Drivi.AI. How can I assist you today?",
      "Hi there! I'm here to help you with our AI-powered solutions.",
      "Welcome! What can I tell you about Drivi.AI's services?"
    ],
    services: [
      "We offer web design, billing software, inventory management, and AI consulting services for small and medium businesses.",
      "Our main services include custom web development, automated billing systems, smart inventory management, and AI integration consulting.",
      "Drivi.AI specializes in AI-powered solutions: website development, billing automation, inventory systems, and business consulting."
    ],
    pricing: [
      "Our pricing varies based on your specific needs. Would you like to schedule a consultation to discuss your requirements?",
      "We offer competitive pricing tailored to small and medium businesses. Contact us at drivi.ai@outlook.com for a custom quote.",
      "Pricing depends on the scope of your project. Call us at 8390388389 for a personalized quote."
    ],
    contact: [
    "You can reach us at:\n📞 Phone: 8390388389\n📱 WhatsApp: 9832208259\n✉️ Email: drivi.ai@outlook.com\nWe respond within 2 hours!",
    "Contact Drivi.AI:\n📞 Call: 8390388389\n📱 WhatsApp: 9832208259\n✉️ Email: drivi.ai@outlook.com\nOur team is here to help 24/7!",
    "Get in touch:\n📞 8390388389\n📱 WhatsApp: 9832208259\n✉️ Email: drivi.ai@outlook.com\nReady to transform your business?"
  ],
    founder: [
      "Ram Kamal Roy, our founder, has nearly 20 years of experience with leading organizations like ICICI, HSBC, Finastra, and Wipro Technologies.",
      "Our founder Ram Kamal Roy is from Durgapur and specializes in AI-enabled IT solutions for business growth.",
      "Ram Kamal Roy founded Drivi.AI to help small and medium businesses grow through intelligent technology solutions."
    ],
    default: [
      "That's a great question! For detailed information, please contact us at drivi.ai@outlook.com or call 8390388389.",
      "I'd be happy to connect you with our team for more specific details. Reach us at drivi.ai@outlook.com",
      "For comprehensive answers, our experts are available at 8390388389 or drivi.ai@outlook.com"
    ]
  };

  const getRandomResponse = (category: keyof typeof botResponses) => {
    const responses = botResponses[category];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const getBotResponse = (userMessage: string): string => {
    const message = userMessage.toLowerCase();

    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return getRandomResponse('greetings');
    } else if (message.includes('service') || message.includes('what do you do') || message.includes('help with')) {
      return getRandomResponse('services');
    } else if (message.includes('price') || message.includes('cost') || message.includes('quote')) {
      return getRandomResponse('pricing');
    } else if (message.includes('contact') || message.includes('phone') || message.includes('email')) {
      return getRandomResponse('contact');
    } else if (message.includes('founder') || message.includes('ram kamal') || message.includes('ceo')) {
      return getRandomResponse('founder');
    } else if (message.includes('web') || message.includes('website')) {
      return "We create stunning, AI-powered websites that help businesses grow. Our web solutions are fast, intelligent, and user-friendly.";
    } else if (message.includes('billing') || message.includes('invoice')) {
      return "Our automated billing software streamlines your invoicing process with AI-powered features for faster, error-free billing.";
    } else if (message.includes('inventory')) {
      return "Our smart inventory management system uses AI to optimize stock levels, predict demand, and reduce operational costs.";
    } else if (message.includes('ai') || message.includes('artificial intelligence')) {
      return "We integrate AI into your business processes to automate tasks, improve efficiency, and drive growth. From chatbots to predictive analytics!";
    } else {
      return getRandomResponse('default');
    }
  };

  const handleSendMessage = () => {
    if (!inputValue.trim() || isTyping) return;

    const currentInput = inputValue;
    const userMessage: Message = {
      id: Date.now(),
      text: currentInput,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => {
      const newMessages = [...prev, userMessage];
      // Keep only last 6 messages to prevent UI overflow
      return newMessages.length > 6 ? newMessages.slice(-6) : newMessages;
    });

    setInputValue("");
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: Date.now() + 1,
        text: getBotResponse(currentInput),
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => {
        const newMessages = [...prev, botResponse];
        // Keep only last 6 messages to prevent UI overflow
        return newMessages.length > 6 ? newMessages.slice(-6) : newMessages;
      });
      setIsTyping(false);
    }, 1000 + Math.random() * 1000); // Random delay between 1-2 seconds
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          {/* 24x7 Label */}
          {!isOpen && (
            <div className="absolute -top-12 -left-8 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce">
              Ask Drivi.AI
            </div>
          )}
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className="chatbot-button w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 shadow-2xl hover:shadow-3xl transition-all duration-300 text-white border-2 border-white p-2 touch-manipulation"
          >
            {isOpen ? (
              <X className="h-7 w-7" />
            ) : (
              <img 
                src={driviLogo} 
                alt="Drivi.AI" 
                className="w-full h-full object-contain rounded-full"
              />
            )}
          </Button>
        </div>
      </div>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-2 sm:right-6 w-[90vw] sm:w-80 max-w-sm h-[450px] z-40 animate-in slide-in-from-bottom-5 duration-300">
          <Card className="h-full flex flex-col shadow-2xl border-2 border-purple-500 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 text-white p-4 rounded-t-lg relative">
              <div className="flex items-center space-x-3 pr-8">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg p-1">
                  <img 
                    src={driviLogo} 
                    alt="Drivi.AI" 
                    className="w-full h-full object-contain rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm">Ask Drivi.AI</h3>
                  <p className="text-xs opacity-90">AI-Powered Assistant</p>
                </div>
                <div className="ml-auto">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-white hover:bg-white hover:bg-opacity-20 h-8 w-8 p-0 z-10 rounded-full bg-black bg-opacity-30"
              >
                <X className="h-4 w-4" />
              </Button>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0 relative">
              {/* Messages Area */}
              <div 
                ref={messagesContainerRef}
                className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-gray-900 scroll-smooth"
              >
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-2 ${
                      message.isBot ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    {message.isBot && messages.length <= 2 && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-purple-300">
                        <img 
                          src={driviLogo} 
                          alt="Drivi.AI" 
                          className="w-4 h-4 object-contain rounded-full"
                        />
                      </div>
                    )}
                    <div
                      className={`max-w-[200px] p-2 rounded-lg text-sm break-words whitespace-pre-wrap ${
                        message.isBot
                          ? `bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 text-gray-900 dark:text-gray-100 border border-purple-200 dark:border-gray-600 ${messages.length > 2 ? 'ml-8' : ''}`
                          : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      }`}
                    >
                      {message.text}
                    </div>
                    {!message.isBot && (
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <User className="h-3 w-3 text-white" />
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-start space-x-2">
                    {messages.length <= 2 && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0 border border-purple-300">
                        <img 
                          src={driviLogo} 
                          alt="Drivi.AI" 
                          className="w-4 h-4 object-contain rounded-full"
                        />
                      </div>
                    )}
                    <div className={`bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 border border-purple-200 dark:border-gray-600 p-2 rounded-lg text-sm ${messages.length > 2 ? 'ml-8' : ''}`}>
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area - Fixed Position */}
              <div className="p-3 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-shrink-0">
                <div className="flex space-x-2 items-center">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 text-sm touch-manipulation h-10"
                    style={{ fontSize: '16px' }}
                    disabled={isTyping}
                  />
                  <Button
                    onClick={handleSendMessage}
                    size="sm"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-3 touch-manipulation h-10 w-10 flex-shrink-0"
                    disabled={isTyping || !inputValue.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Scroll to Bottom Button */}
              {showScrollButton && (
                <Button
                  onClick={scrollToBottom}
                  className="absolute bottom-16 right-4 w-8 h-8 rounded-full bg-purple-500 hover:bg-purple-600 text-white shadow-lg z-10"
                  size="sm"
                >
                  <ChevronDown className="h-3 w-3" />
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}