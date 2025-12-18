import React, { useState } from 'react';
import { Sparkles, Send, Bot } from 'lucide-react';
import Button from '../Button';

/**
 * AIPreview component
 * Interactive preview of AI assistant feature
 * Enhanced with animations and accessibility
 */
const AIPreview = () => {
  const [messages] = useState([
    {
      type: 'user',
      text: 'When is my next service due?',
    },
    {
      type: 'assistant',
      text: 'Your next service is due in 15 days. I recommend scheduling an oil change and tire rotation.',
    },
    {
      type: 'user',
      text: 'What services does my vehicle need?',
    },
    {
      type: 'assistant',
      text: 'Based on your vehicle history, I suggest: Oil change (due), Brake inspection (recommended), and Air filter replacement (optional).',
    },
  ]);

  return (
    <section 
      id="ai-assistant" 
      className="py-12 sm:py-16 lg:py-24 bg-white"
      aria-labelledby="ai-assistant-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column - Content */}
          <div className="animate-fade-in">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4 sm:mb-6"
              role="status"
              aria-label="AI-Powered Assistant badge"
            >
              <Sparkles size={16} aria-hidden="true" />
              <span>AI-Powered Assistant</span>
            </div>

            <h2 
              id="ai-assistant-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6"
            >
              Your Personal
              <span className="text-primary-600 block sm:inline"> Vehicle Assistant</span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Get instant answers about your vehicle maintenance, service history,
              and recommendations. Our AI assistant is available 24/7 to help you
              make informed decisions about your vehicle care.
            </p>

            <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8" role="list">
              {[
                'Real-time service recommendations',
                'Maintenance schedule tracking',
                'Cost estimation and budgeting',
                'Instant answers to vehicle questions',
              ].map((feature, index) => (
                <li 
                  key={index} 
                  className="flex items-start gap-3 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="w-6 h-6 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 transition-all duration-300 group-hover:bg-primary-600">
                    <span className="text-primary-600 text-sm group-hover:text-white transition-colors duration-300" aria-hidden="true">✓</span>
                  </div>
                  <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>

            <Button 
              size="lg" 
              onClick={() => document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' })}
              className="transform transition-all duration-300 hover:scale-105 hover:shadow-lg"
              aria-label="Try AI Assistant for free"
            >
              Try AI Assistant Free
            </Button>
          </div>

          {/* Right Column - Chat Preview */}
          <div className="relative mt-8 lg:mt-0 animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="bg-gray-900 rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-500 hover:scale-105">
              {/* Chat Header */}
              <div className="bg-gray-800 px-4 sm:px-6 py-3 sm:py-4 flex items-center gap-3 border-b border-gray-700">
                <div className="w-10 h-10 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <Bot size={20} className="text-white" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm sm:text-base">ReviveRide Assistant</h3>
                  <p className="text-gray-400 text-xs sm:text-sm">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" aria-hidden="true"></span>
                    Online
                  </p>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-4 sm:p-6 space-y-3 sm:space-y-4 min-h-[250px] sm:min-h-[300px] bg-gray-900">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex gap-2 sm:gap-3 animate-slide-up ${
                      message.type === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                    style={{ animationDelay: `${index * 0.2}s` }}
                    role="article"
                    aria-label={`${message.type === 'user' ? 'User' : 'Assistant'} message`}
                  >
                    {message.type === 'assistant' && (
                      <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0">
                        <Bot size={16} className="text-white" aria-hidden="true" />
                      </div>
                    )}
                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-lg px-3 sm:px-4 py-2 sm:py-3 transform transition-all duration-300 hover:scale-105 ${
                        message.type === 'user'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-800 text-gray-100'
                      }`}
                    >
                      <p className="text-xs sm:text-sm">{message.text}</p>
                    </div>
                    {message.type === 'user' && (
                      <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-gray-300 text-xs" aria-hidden="true">U</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="bg-gray-800 px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-700">
                <div className="flex items-center gap-2 sm:gap-3">
                  <input
                    type="text"
                    placeholder="Ask about your vehicle..."
                    className="flex-1 bg-gray-700 text-white placeholder-gray-400 rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-200"
                    disabled
                    aria-label="Chat input (disabled for preview)"
                  />
                  <button
                    className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 transform hover:scale-110 disabled:opacity-50"
                    disabled
                    aria-label="Send message"
                  >
                    <Send size={18} className="sm:w-5 sm:h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -z-10 -top-4 -right-4 w-32 h-32 bg-primary-100 rounded-full blur-2xl opacity-50 animate-pulse" aria-hidden="true"></div>
            <div className="absolute -z-10 -bottom-4 -left-4 w-32 h-32 bg-primary-100 rounded-full blur-2xl opacity-50 animate-pulse" style={{ animationDelay: '1s' }} aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIPreview;
