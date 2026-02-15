import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot, User, Minimize2 } from "lucide-react";

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "ai",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      time: "10:00 AM",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newUserMessage = {
      id: messages.length + 1,
      type: "user",
      content: inputValue,
      time: new Date().toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((prev) => [...prev, newUserMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: "ai",
        content: getAIResponse(inputValue),
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (input) => {
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("attendance")) {
      return "Your current attendance is 94.5%. You need to maintain at least 75% to be eligible for exams. Keep it up!";
    } else if (lowerInput.includes("assignment")) {
      return "You have 8 pending assignments. The next deadline is Database Management on Friday.";
    } else if (lowerInput.includes("result") || lowerInput.includes("grade")) {
      return "Your latest results show an improvement! Your current GPA is 8.7. Great progress!";
    } else if (
      lowerInput.includes("schedule") ||
      lowerInput.includes("timetable")
    ) {
      return "Your classes run from 9 AM to 5 PM on weekdays. Check your department noticeboard for any changes.";
    } else {
      return "I can help you with attendance, assignments, results, schedules, and more. What would you like to know?";
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  if (!isOpen) {
    return (
      <button className="ai-chat-button" onClick={() => setIsOpen(true)}>
        <MessageCircle size={28} />
      </button>
    );
  }

  return (
    <div className="ai-chat-popup">
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-avatar">
            <Bot size={20} />
          </div>
          <div>
            <div className="chat-title">AI Assistant</div>
            <div className="chat-subtitle">Online</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: "8px" }}>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            <Minimize2 size={18} />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            style={{
              background: "none",
              border: "none",
              color: "white",
              cursor: "pointer",
            }}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="chat-messages">
        {messages.map((message) => (
          <div key={message.id} className={`message ${message.type}`}>
            <div className={`message-avatar ${message.type}`}>
              {message.type === "ai" ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div>
              <div className="message-content">{message.content}</div>
              <div className="message-time">{message.time}</div>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="message ai">
            <div className="message-avatar ai">
              <Bot size={16} />
            </div>
            <div className="typing-indicator">
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
              <div className="typing-dot"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="chat-send-btn" onClick={handleSend}>
          <Send size={18} />
        </button>
      </div>
    </div>
  );
};

export default AIChat;
