import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, Bot, User, ChevronDown, ArrowRight } from "lucide-react";
import { Link, useLocation } from "wouter";
import driviLogo from "@/assets/drivi-logo.jpg";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
  buttons?: string[];
}

interface ChatState {
  step: 'welcome' | 'business-type' | 'requirements' | 'complete';
  businessType?: string;
  requirement?: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Welcome to Drivi.AI! 🚀 I'm here to help you find the perfect AI-powered solution for your business. Let's start by understanding your business type:",
      isBot: true,
      timestamp: new Date(),
      buttons: ['Retailer', 'Garments', 'eCommerce', 'Real-estate', 'Transportation', 'Logistics', 'Restaurant']
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const [chatState, setChatState] = useState<ChatState>({ step: 'business-type' });
  const [showOfferPopup, setShowOfferPopup] = useState(false);
  const [location] = useLocation();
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

  // Show offer popup after 4 seconds on homepage
  useEffect(() => {
    if (location === "/" || location === "") {
      const timer = setTimeout(() => {
        setShowOfferPopup(true);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [location]);

  // Auto-hide popup after 12 seconds
  useEffect(() => {
    if (showOfferPopup) {
      const timer = setTimeout(() => {
        setShowOfferPopup(false);
      }, 12000);
      return () => clearTimeout(timer);
    }
  }, [showOfferPopup]);

  const businessTypes = ['Retailer', 'Garments', 'eCommerce', 'Real-estate', 'Transportation', 'Logistics', 'Restaurant'];
  
  const requirements = [
    'Static Website',
    'Dynamic website', 
    'Interactive website with live Chatbot support',
    'Multiple system integration',
    'Customised Solutions for your business',
    'Have specific problems to get addressed in a consultative mode'
  ];

  const handleButtonClick = (buttonText: string) => {
    const userMessage: Message = {
      id: Date.now(),
      text: buttonText,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => {
      const newMessages = [...prev, userMessage];
      return newMessages.length > 6 ? newMessages.slice(-6) : newMessages;
    });

    setIsTyping(true);

    setTimeout(() => {
      let botResponse: Message;
      
      if (chatState.step === 'business-type') {
        setChatState({ step: 'requirements', businessType: buttonText });
        botResponse = {
          id: Date.now() + 1,
          text: `Great choice! For ${buttonText} businesses, what type of solution are you looking for?`,
          isBot: true,
          timestamp: new Date(),
          buttons: requirements
        };
      } else if (chatState.step === 'requirements') {
        setChatState({ step: 'complete', businessType: chatState.businessType, requirement: buttonText });
        botResponse = {
          id: Date.now() + 1,
          text: `Perfect! For ${chatState.businessType} business with ${buttonText}, I'll connect you with our specialist team.\n\n📞 Call: 9832208259 | 9614400500\n📱 WhatsApp: 9832208259\n✉️ Email: drivi.ai@outlook.com\n\nOur experts will contact you within 2 hours to discuss your specific requirements!`,
          isBot: true,
          timestamp: new Date()
        };
      } else {
        botResponse = {
          id: Date.now() + 1,
          text: "Thank you for your interest! Our team will contact you shortly.",
          isBot: true,
          timestamp: new Date()
        };
      }

      setMessages(prev => {
        const newMessages = [...prev, botResponse];
        return newMessages.length > 6 ? newMessages.slice(-6) : newMessages;
      });
      setIsTyping(false);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    if (chatState.step === 'complete') {
      return "Our team will contact you shortly! For immediate assistance, call 9832208259 or WhatsApp us.";
    }
    
    return "Please select one of the options above to help me assist you better!";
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
          {/* Animated Offer Popup */}
          {showOfferPopup && (
            <div className="absolute bottom-20 right-0 z-50 animate-in slide-in-from-bottom-5 duration-500">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white p-4 rounded-xl shadow-2xl min-w-[280px] max-w-[320px] border-2 border-white relative">
                {/* Arrow pointing to chatbot */}
                <div className="absolute -bottom-2 right-6 w-4 h-4 bg-red-500 transform rotate-45"></div>
                
                {/* Close button */}
                <button 
                  onClick={() => setShowOfferPopup(false)}
                  className="absolute top-2 right-2 text-white hover:text-gray-200 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>

                <div className="text-center">
                  <div className="mb-2">
                    <span className="inline-block bg-yellow-400 text-red-600 px-3 py-1 rounded-full text-xs font-black animate-pulse">
                      🔥 LIMITED OFFER 🔥
                    </span>
                  </div>
                  <h3 className="text-lg font-black mb-2">
                    Professional Website
                  </h3>
                  <div className="text-2xl font-black mb-2">
                    ₹4,999/-
                  </div>
                  <p className="text-sm font-bold mb-2 text-yellow-100">
                    Boost your Business in this Diwali and stay ahead
                  </p>
                  <p className="text-sm mb-3">
                    No Hidden Costs • Fully Responsive
                  </p>
                  <Link href="/services">
                    <Button 
                      onClick={() => setShowOfferPopup(false)}
                      className="bg-white text-red-600 hover:bg-gray-100 w-full text-sm py-2 font-bold rounded-lg transition-all duration-300 hover:scale-105"
                    >
                      Know More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}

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
        <div className="fixed bottom-24 right-2 sm:right-6 w-[95vw] sm:w-96 max-w-md h-[500px] z-40 animate-in slide-in-from-bottom-5 duration-300">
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
                      className={`max-w-[280px] w-full p-3 rounded-lg text-sm break-words whitespace-pre-wrap ${
                        message.isBot
                          ? `bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-700 text-gray-900 dark:text-gray-100 border border-purple-200 dark:border-gray-600 ${messages.length > 2 ? 'ml-8' : ''}`
                          : 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white'
                      }`}
                    >
                      {message.text}
                      {message.buttons && (
                        <div className="mt-3 space-y-2">
                          {message.buttons.map((button, index) => (
                            <Button
                              key={index}
                              size="sm"
                              variant="outline"
                              onClick={() => handleButtonClick(button)}
                              className="w-full text-xs h-8 border-purple-300 text-purple-700 hover:bg-purple-100 hover:border-purple-400 transition-colors duration-200 text-left justify-start px-2 whitespace-normal break-words"
                              style={{ minHeight: '32px' }}
                            >
                              {button}
                            </Button>
                          ))}
                        </div>
                      )}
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