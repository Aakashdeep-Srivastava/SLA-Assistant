import React, { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { apiService } from '../services/apiService';
import { ChatMessage } from '../types';

export function ChatInterface() {
  const { state, dispatch, isAuthenticated } = useApp();
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [state.chatMessages, state.isTyping]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;
    if (!isAuthenticated || !state.user) return;

    const messageToSend = message.trim();
    setMessage('');
    dispatch({ type: 'SET_TYPING', payload: true });

    try {
      // Add user message to state immediately
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        content: messageToSend,
        sender: 'user',
        timestamp: new Date()
      };
      dispatch({ type: 'ADD_MESSAGE', payload: userMessage });

      // Send message to API and get AI response
      const aiResponse = await apiService.sendMessage(state.user.id, messageToSend);
      dispatch({ type: 'SET_TYPING', payload: false });
      dispatch({ type: 'ADD_MESSAGE', payload: aiResponse });
    } catch (error) {
      console.error('Error sending message:', error);
      dispatch({ type: 'SET_TYPING', payload: false });
      
      // Add error message to chat
      const errorMessage: ChatMessage = {
        id: Date.now().toString() + '_error',
        content: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date()
      };
      dispatch({ type: 'ADD_MESSAGE', payload: errorMessage });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQuestions = [
    "How can I make my commute more sustainable?",
    "What are some eco-friendly restaurants near me?",
    "Help me reduce food waste at home",
    "Best sustainable fashion brands for my style?"
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">AI Sustainability Coach</h1>
            <p className="text-sm text-gray-500">Personalized advice for your lifestyle</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 pb-20 lg:pb-4">
        <div className="max-w-4xl mx-auto">
          {state.chatMessages.length === 1 && (
            <div className="mb-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setMessage(question)}
                    className="p-3 text-left text-sm bg-white border border-gray-200 rounded-lg hover:border-emerald-300 hover:bg-emerald-50 transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>
          )}

          {state.chatMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex mb-6 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs sm:max-w-md lg:max-w-lg xl:max-w-xl rounded-2xl px-4 py-3 ${
                  msg.sender === 'user'
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white border border-gray-200 text-gray-900'
                }`}
              >
                <p className="text-sm leading-relaxed">{msg.content}</p>
                {msg.culturalInsights && msg.culturalInsights.matchedPreferences.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <p className="text-xs text-gray-500 mb-2">Cultural insights:</p>
                    <div className="flex flex-wrap gap-1">
                      {msg.culturalInsights.matchedPreferences.map((pref, index) => (
                        <span
                          key={index}
                          className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full"
                        >
                          {pref}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <p className="text-xs opacity-70 mt-2">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}

          {state.isTyping && (
            <div className="flex justify-start mb-6">
              <div className="bg-white border border-gray-200 rounded-2xl px-4 py-3 flex items-center space-x-2">
                <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
                <span className="text-sm text-gray-500">AI is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about sustainable living..."
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
              />
            </div>
            <button
              onClick={handleSendMessage}
              disabled={!message.trim() || state.isTyping}
              className="p-3 bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-xl transition-colors"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}