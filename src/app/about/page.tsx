"use client";

import { FiCheckCircle, FiTrendingUp, FiShield, FiUsers } from "react-icons/fi";

export default function AboutPage() {
  return (
    <main className="bg-luxury-black">
      {/* Hero */}
      <section className="bg-luxury-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-white mb-6">
            About <span className="text-luxury-gold">Motokroy.complex</span>
          </h1>
          <p className="text-xl text-luxury-white/80 max-w-3xl mx-auto">
            The premier platform for premium luxury car auctions and transactions.
            Where exclusivity meets excellence.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-luxury-dark py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-bold text-luxury-gold mb-6">
                Our Story
              </h2>
              <p className="text-luxury-white/80 leading-relaxed mb-6">
                Founded in 2023, Motokroy.complex revolutionizes how luxury vehicles
                are bought and sold. We recognized a gap in the market for a truly
                premium, curated auction platform.
              </p>
              <p className="text-luxury-white/80 leading-relaxed">
                Our mission is to connect discerning buyers with exceptional vehicles
                through a transparent, secure, and sophisticated platform that 
                prioritizes quality over quantity.
              </p>
            </div>
            <div className="h-96 bg-gradient-to-br from-luxury-gold/10 to-luxury-black rounded-lg border border-luxury-gold/20 flex items-center justify-center">
              <p className="text-luxury-white/30 text-xl">Platform Preview</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-luxury-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-luxury-gold text-center mb-16">
            Our Values
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: FiShield, title: "Trust", desc: "Verified sellers and secure transactions" },
              { icon: FiCheckCircle, title: "Quality", desc: "Curated selection of premium vehicles" },
              { icon: FiTrendingUp, title: "Excellence", desc: "Industry-leading platform features" },
              { icon: FiUsers, title: "Community", desc: "Exclusive network of enthusiasts" },
            ].map((value, idx) => {
              const Icon = value.icon;
              return (
                <div
                  key={idx}
                  className="glass-effect p-8 text-center rounded-lg border border-luxury-gold/20"
                >
                  <Icon className="mx-auto mb-4 text-luxury-gold" size={40} />
                  <h3 className="text-xl font-bold text-luxury-gold mb-2">
                    {value.title}
                  </h3>
                  <p className="text-luxury-white/70">{value.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-luxury-dark py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-serif font-bold text-luxury-gold text-center mb-16">
            By the Numbers
          </h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Premium Brands" },
              { number: "500+", label: "Active Listings" },
              { number: "10K+", label: "Trusted Members" },
              { number: "98%", label: "Satisfaction Rate" },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                <p className="text-5xl font-bold text-luxury-gold mb-2">
                  {stat.number}
                </p>
                <p className="text-luxury-white/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-luxury-black py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif font-bold text-luxury-white mb-8">
            Ready to Experience <span className="text-luxury-gold">Luxury</span>?
          </h2>
          <div className="flex gap-4 justify-center flex-wrap">
            <a href="/browse" className="btn-primary">
              Browse Auctions
            </a>
            <a href="/contact" className="btn-secondary">
              Get in Touch
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
