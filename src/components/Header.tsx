"use client";

import Link from "next/link";
import { useState } from "react";
import { FiMenu, FiX, FiUser, FiMessageSquare } from "react-icons/fi";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-luxury-dark border-b-2 border-luxury-gold sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-luxury-gold rounded-none flex items-center justify-center">
              <span className="text-luxury-black font-serif font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-serif font-bold text-luxury-gold hidden sm:block">
              MOTOKROY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/browse" className="text-luxury-white hover:text-luxury-gold transition">
              Browse
            </Link>
            <Link href="/about" className="text-luxury-white hover:text-luxury-gold transition">
              About
            </Link>
            <Link href="/contact" className="text-luxury-white hover:text-luxury-gold transition">
              Contact
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/messages" className="text-luxury-white hover:text-luxury-gold transition p-2">
              <FiMessageSquare size={20} />
            </Link>
            <Link href="/auth/login" className="text-luxury-white hover:text-luxury-gold transition p-2">
              <FiUser size={20} />
            </Link>
            <Link href="/admin" className="btn-primary text-sm">
              Admin
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-luxury-gold p-2"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <nav className="md:hidden pb-6 border-t border-luxury-gold/30">
            <div className="flex flex-col space-y-4 pt-4">
              <Link href="/browse" className="text-luxury-white hover:text-luxury-gold transition">
                Browse Auctions
              </Link>
              <Link href="/about" className="text-luxury-white hover:text-luxury-gold transition">
                About Us
              </Link>
              <Link href="/contact" className="text-luxury-white hover:text-luxury-gold transition">
                Contact
              </Link>
              <Link href="/messages" className="text-luxury-white hover:text-luxury-gold transition">
                Messages
              </Link>
              <Link href="/auth/login" className="btn-primary text-sm inline-block">
                Sign In
              </Link>
              <Link href="/admin" className="btn-secondary text-sm inline-block">
                Admin
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
