"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function Hero() {
  return (
    <section className="relative bg-luxury-black min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-luxury-gold/5 via-luxury-black to-luxury-dark opacity-50" />
      
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-luxury-gold/10 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl opacity-10" />

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="mb-6 leading-tight">
          <span className="block text-luxury-white mb-2">Premium</span>
          <span className="gradient-text block mb-2">LUXURY CARS</span>
          <span className="block text-luxury-white">Curated for You</span>
        </h1>

        <p className="text-xl text-luxury-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
          Discover an exclusive collection of premium vehicles through our curated auction platform. 
          Experience excellence in automotive shopping.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Link href="/browse" className="btn-primary group flex items-center gap-2">
            Browse Auctions
            <FiArrowRight className="group-hover:translate-x-1 transition" />
          </Link>
          <Link href="/about" className="btn-secondary">
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
          <div className="border-t-2 border-luxury-gold pt-4">
            <p className="text-3xl md:text-4xl font-bold text-luxury-gold mb-2">500+</p>
            <p className="text-sm text-luxury-white/60">Premium Vehicles</p>
          </div>
          <div className="border-t-2 border-luxury-gold pt-4">
            <p className="text-3xl md:text-4xl font-bold text-luxury-gold mb-2">10K+</p>
            <p className="text-sm text-luxury-white/60">Active Buyers</p>
          </div>
          <div className="border-t-2 border-luxury-gold pt-4">
            <p className="text-3xl md:text-4xl font-bold text-luxury-gold mb-2">98%</p>
            <p className="text-sm text-luxury-white/60">Satisfaction</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-luxury-gold rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-luxury-gold rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
