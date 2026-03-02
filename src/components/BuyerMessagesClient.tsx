"use client";

import { useState } from "react";
import { FiSend } from "react-icons/fi";

interface Message {
  id: number;
  sender: string;
  avatar: string;
  content: string;
  timestamp: string;
  isOwn: boolean;
}

interface Conversation {
  id: number;
  seller: string;
  vehicle: string;
  avatar: string;
  lastMessage: string;
  timestamp: string;
}

const conversations: Conversation[] = [
  {
    id: 1,
    seller: "Premium Motors Inc.",
    vehicle: "2023 Ferrari F8 Tributo",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",
    lastMessage: "The car is in pristine condition",
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    seller: "Luxury Auto Sales",
    vehicle: "2024 Lamborghini Revuelto",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50&fit=crop",
    lastMessage: "We can arrange a viewing this weekend",
    timestamp: "1 day ago",
  },
];

const mockMessages: Message[] = [
  {
    id: 1,
    sender: "Premium Motors Inc.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",
    content: "Hello! Thank you for your interest in the Ferrari F8.",
    timestamp: "Yesterday at 3:45 PM",
    isOwn: false,
  },
  {
    id: 2,
    sender: "You",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop",
    content: "Hi! Can you tell me more about the condition?",
    timestamp: "Yesterday at 4:12 PM",
    isOwn: true,
  },
  {
    id: 3,
    sender: "Premium Motors Inc.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop",
    content: "The car is in pristine condition with only 500 miles.",
    timestamp: "2 hours ago",
    isOwn: false,
  },
];

export default function BuyerMessagesClient() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(1);
  const [messageText, setMessageText] = useState("");

  const currentConversation = conversations.find((c) => c.id === selectedConversation);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageText.trim()) {
      console.log("Sending message:", messageText);
      setMessageText("");
    }
  };

  return (
    <main className="bg-luxury-black min-h-screen py-8 px-4 sm:px-6 lg:px-8 flex flex-col">
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col">
        <h1 className="text-4xl font-serif font-bold text-luxury-white mb-2">Messages</h1>
        <p className="text-luxury-white/60 mb-8">
          {conversations.length} conversation(s) with sellers
        </p>

        {/* Messages Container */}
        <div className="flex gap-6 flex-1 min-h-0">
          {/* Conversations List */}
          <div className="w-80 glass-effect rounded-lg border border-luxury-gold/20 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-luxury-gold/20">
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-3 py-2 rounded focus:border-luxury-gold outline-none"
              />
            </div>

            <div className="overflow-y-auto flex-1">
              {conversations.map((conv) => (
                <button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`w-full p-4 border-b border-luxury-gold/10 hover:bg-luxury-gold/5 transition text-left ${
                    selectedConversation === conv.id ? "bg-luxury-gold/10" : ""
                  }`}
                >
                  <div className="flex gap-3">
                    <img
                      src={conv.avatar}
                      alt={conv.seller}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-luxury-white font-semibold truncate">
                        {conv.seller}
                      </p>
                      <p className="text-xs text-luxury-white/60 mb-1 truncate">
                        {conv.vehicle}
                      </p>
                      <p className="text-xs text-luxury-white/50 line-clamp-1">
                        {conv.lastMessage}
                      </p>
                      <p className="text-xs text-luxury-white/40 mt-1">
                        {conv.timestamp}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          {currentConversation && (
            <div className="flex-1 glass-effect rounded-lg border border-luxury-gold/20 overflow-hidden flex flex-col">
              {/* Chat Header */}
              <div className="p-6 border-b border-luxury-gold/20 bg-luxury-gold/5">
                <h2 className="text-xl font-serif font-bold text-luxury-white mb-1">
                  {currentConversation.seller}
                </h2>
                <p className="text-sm text-luxury-white/60">
                  {currentConversation.vehicle}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {mockMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 ${msg.isOwn ? "flex-row-reverse" : ""}`}
                  >
                    <img
                      src={msg.avatar}
                      alt={msg.sender}
                      className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                    />
                    <div
                      className={`flex flex-col ${msg.isOwn ? "items-end" : ""}`}
                    >
                      <p className="text-xs text-luxury-white/50 mb-1">
                        {msg.timestamp}
                      </p>
                      <div
                        className={`px-4 py-2 rounded-lg max-w-xs ${
                          msg.isOwn
                            ? "bg-luxury-gold/20 border border-luxury-gold/50 text-luxury-white"
                            : "bg-luxury-gold/10 border border-luxury-gold/30 text-luxury-white"
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <form
                onSubmit={handleSendMessage}
                className="p-6 border-t border-luxury-gold/20 flex gap-3"
              >
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none"
                />
                <button type="submit" className="btn-primary p-3 flex items-center gap-2">
                  <FiSend size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
