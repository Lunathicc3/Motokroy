"use client";

import Link from "next/link";
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-luxury-black border-t-2 border-luxury-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-luxury-gold rounded-none flex items-center justify-center">
                <span className="text-luxury-black font-serif font-bold text-lg">M</span>
              </div>
              <span className="text-lg font-serif font-bold text-luxury-gold">MOTOKROY</span>
            </div>
            <p className="text-luxury-white/60 text-sm leading-relaxed">
              Premium luxury car auction platform for discerning buyers and sellers.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-luxury-gold font-bold mb-4">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/browse" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Browse Auctions
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Sell Vehicle
                </Link>
              </li>
              <li>
                <Link href="/messages" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Messages
                </Link>
              </li>
              <li>
                <Link href="/auth/login" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Sign In
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-luxury-gold font-bold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-luxury-white/60 hover:text-luxury-gold transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-luxury-gold font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-luxury-white/60">
                Email: <a href="mailto:hello@motokroy.com" className="text-luxury-gold hover:text-yellow-300 transition">hello@motokroy.com</a>
              </li>
              <li className="text-luxury-white/60">
                Phone: <a href="tel:+1234567890" className="text-luxury-gold hover:text-yellow-300 transition">+1 (234) 567-8900</a>
              </li>
              <li className="text-luxury-white/60">
                Headquarters: Luxury Plaza, Premium City
              </li>
            </ul>
          </div>
        </div>

        {/* Social & Bottom */}
        <div className="border-t border-luxury-gold/20 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-luxury-white/50 text-sm">
              © 2024 Motokroy.complex. All rights reserved.
            </p>
            
            <div className="flex gap-4">
              <a href="#" className="text-luxury-gold hover:text-yellow-300 transition p-2">
                <FiFacebook size={20} />
              </a>
              <a href="#" className="text-luxury-gold hover:text-yellow-300 transition p-2">
                <FiInstagram size={20} />
              </a>
              <a href="#" className="text-luxury-gold hover:text-yellow-300 transition p-2">
                <FiTwitter size={20} />
              </a>
              <a href="#" className="text-luxury-gold hover:text-yellow-300 transition p-2">
                <FiLinkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
