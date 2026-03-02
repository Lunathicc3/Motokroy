"use client";

import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function CTA() {
  return (
    <section className="bg-gradient-to-r from-luxury-gold/10 via-luxury-black to-luxury-dark py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-luxury-gold/5 rounded-full blur-3xl" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury-white mb-6">
          Ready to Find Your Dream Car?
        </h2>

        <p className="text-xl text-luxury-white/80 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join thousands of discerning buyers exploring premium vehicles. 
          Browse our exclusive collection or list your luxury vehicle with us today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/browse" className="btn-primary group flex items-center gap-2">
            Start Browsing
            <FiArrowRight className="group-hover:translate-x-1 transition" />
          </Link>
          <Link href="/admin" className="btn-secondary">
            Sell Your Vehicle
          </Link>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 pt-8 border-t border-luxury-gold/20">
          <p className="text-luxury-white/60 text-sm mb-6">Trusted by luxury automotive enthusiasts worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            <span className="text-luxury-gold font-serif font-bold">Ferrari</span>
            <span className="text-luxury-gold font-serif font-bold">Lamborghini</span>
            <span className="text-luxury-gold font-serif font-bold">Porsche</span>
            <span className="text-luxury-gold font-serif font-bold">Mercedes</span>
            <span className="text-luxury-gold font-serif font-bold">BMW</span>
          </div>
        </div>
      </div>
    </section>
  );
}
