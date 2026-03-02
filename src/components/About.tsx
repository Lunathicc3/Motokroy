"use client";

import { FiCheck } from "react-icons/fi";

export default function About() {
  const features = [
    { title: "Curated Selection", desc: "Only premium, verified vehicles" },
    { title: "Secure Transactions", desc: "Protected buyer & seller platform" },
    { title: "Expert Verification", desc: "Professional inspection reports" },
    { title: "24/7 Support", desc: "Dedicated concierge service" },
  ];

  return (
    <section className="bg-luxury-dark py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div>
            <h2 className="section-title mb-6">Why Choose Motokroy.complex</h2>
            
            <p className="text-luxury-white/80 text-lg mb-8 leading-relaxed">
              We've redefined the luxury car marketplace. Our exclusive platform brings together 
              discerning buyers and verified sellers in a sophisticated, transparent ecosystem.
            </p>

            <div className="space-y-6 mb-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-luxury-gold/20 border border-luxury-gold">
                      <FiCheck className="text-luxury-gold" size={20} />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-luxury-gold mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-luxury-white/70">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-luxury-white/60 text-sm italic">
              "Experience the pinnacle of automotive excellence with Motokroy.complex"
            </p>
          </div>

          {/* Right side - Visual */}
          <div className="relative h-96 bg-gradient-to-br from-luxury-gold/10 to-luxury-black rounded-lg border border-luxury-gold/20 p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl font-serif font-bold text-luxury-gold mb-4 opacity-30">M</div>
              <h3 className="text-2xl font-serif font-bold text-luxury-white mb-2">
                Elite Marketplace
              </h3>
              <p className="text-luxury-white/60">
                Where luxury meets exclusivity
              </p>
              
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mt-8 pt-8 border-t border-luxury-gold/20">
                <div>
                  <p className="text-3xl font-bold text-luxury-gold">50+</p>
                  <p className="text-xs text-luxury-white/50 mt-1">Premium Brands</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-luxury-gold">500+</p>
                  <p className="text-xs text-luxury-white/50 mt-1">Active Listings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
