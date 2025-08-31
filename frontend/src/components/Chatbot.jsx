import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [messageCount, setMessageCount] = useState(0);
  const MAX_MESSAGES = 5;

  useEffect(() => {
    // Reset message count on page refresh
    setMessageCount(0);
    setMessages([{
      role: 'assistant', 
      content: 'Hi! I\'m your PrimeOra movie assistant. Ask me about movies, recommendations, or anything film-related! 🎬'
    }]);
  }, []);

  const sendMessage = async () => {
    if (!inputMessage.trim() || messageCount >= MAX_MESSAGES) return;

    const userMessage = { role: 'user', content: inputMessage };
    const updatedMessages = [...messages, userMessage];
    
    setMessages(updatedMessages);
    setInputMessage('');
    setMessageCount(prev => prev + 1);

    try {
      const response = await axios.post('http://localhost:3000/primeora/chat', {
        message: inputMessage,
        chatHistory: updatedMessages.slice(0, -1) 
      });

      const assistantMessage = { 
        role: 'assistant', 
        content: response.data.response 
      };
      
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'Sorry, I encountered an error. Please try again later.' 
      }]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-80 h-96 mb-4 flex flex-col">
          <div className="bg-orange-500 text-white p-3 rounded-t-lg flex justify-between items-center">
            <h3 className="font-semibold">Movie Assistant</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`p-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-blue-100 dark:bg-blue-900 ml-8'
                    : 'bg-gray-100 dark:bg-gray-700 mr-8'
                }`}
              >
                {msg.content}
              </div>
            ))}
          </div>

          <div className="p-3 border-t dark:border-gray-600">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={
                  messageCount >= MAX_MESSAGES 
                    ? "Message limit reached (refresh page)"
                    : "Ask about movies..."
                }
                disabled={messageCount >= MAX_MESSAGES}
                className="flex-1 p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              />
              <button
                onClick={sendMessage}
                disabled={!inputMessage.trim() || messageCount >= MAX_MESSAGES}
                className="bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 disabled:opacity-50"
              >
                Send
              </button>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              Messages: {messageCount}/{MAX_MESSAGES}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-orange-500 text-white p-4 rounded-full shadow-lg hover:bg-orange-600 transition-all"
      >
        {isOpen ? '✕' : '🎬'}
      </button>
    </div>
  );
};

export default Chatbot;