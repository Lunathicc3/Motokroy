"use client";

import { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    alert("Thank you! We'll get back to you soon.");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <main className="bg-luxury-black min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-white mb-4">
            Get in <span className="text-luxury-gold">Touch</span>
          </h1>
          <p className="text-lg text-luxury-white/80 max-w-2xl mx-auto">
            Have questions? We're here to help. Contact our team.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Contact Info */}
          {[
            {
              icon: FiPhone,
              title: "Phone",
              content: "+1 (234) 567-8900",
              subtext: "Available 24/7",
            },
            {
              icon: FiMail,
              title: "Email",
              content: "hello@motokroy.com",
              subtext: "We reply within 2 hours",
            },
            {
              icon: FiMapPin,
              title: "Address",
              content: "Luxury Plaza, Premium City, PC 12345",
              subtext: "New York, USA",
            },
          ].map((contact, idx) => {
            const Icon = contact.icon;
            return (
              <div key={idx} className="glass-effect p-8 rounded-lg border border-luxury-gold/20 text-center">
                <Icon className="mx-auto mb-4 text-luxury-gold" size={32} />
                <h3 className="text-xl font-bold text-luxury-gold mb-2">
                  {contact.title}
                </h3>
                <p className="text-luxury-white font-semibold mb-1">{contact.content}</p>
                <p className="text-luxury-white/60 text-sm">{contact.subtext}</p>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="max-w-2xl mx-auto glass-effect p-8 rounded-lg border border-luxury-gold/20">
          <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
            Send us a Message
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-luxury-white font-semibold mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="your@email.com"
                  className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-luxury-white font-semibold mb-2">
                Subject *
              </label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition cursor-pointer"
                required
              >
                <option value="">Select a subject</option>
                <option value="auction">Auction Inquiry</option>
                <option value="selling">Selling a Vehicle</option>
                <option value="support">Technical Support</option>
                <option value="partnership">Partnership Opportunity</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-luxury-white font-semibold mb-2">
                Message *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Tell us how we can help..."
                rows={6}
                className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition resize-none"
                required
              />
            </div>

            <button type="submit" className="w-full btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
