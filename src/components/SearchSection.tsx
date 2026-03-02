"use client";

import { FiSearch } from "react-icons/fi";
import { useState } from "react";

export default function SearchSection() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <section className="bg-luxury-dark py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-luxury-gold mb-8 text-center">
          Find Your Perfect Vehicle
        </h2>

        <div className="glass-effect p-6 md:p-8 backdrop-blur-lg">
          <div className="flex flex-col gap-4">
            {/* Main search bar */}
            <div className="flex items-center gap-3 bg-luxury-black/50 border border-luxury-gold/30 px-4 py-3 rounded-lg">
              <FiSearch className="text-luxury-gold" size={20} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by brand, model, year..."
                className="flex-1 bg-transparent text-luxury-white placeholder-luxury-white/50 outline-none"
              />
            </div>

            {/* Filter options */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              <select className="bg-luxury-black/50 text-luxury-white border border-luxury-gold/30 px-3 py-2 rounded cursor-pointer hover:border-luxury-gold transition">
                <option>All Brands</option>
                <option>Ferrari</option>
                <option>Lamborghini</option>
                <option>Porsche</option>
                <option>BMW</option>
                <option>Mercedes</option>
              </select>

              <select className="bg-luxury-black/50 text-luxury-white border border-luxury-gold/30 px-3 py-2 rounded cursor-pointer hover:border-luxury-gold transition">
                <option>All Years</option>
                <option>2024</option>
                <option>2023</option>
                <option>2022</option>
                <option>2021</option>
              </select>

              <select className="bg-luxury-black/50 text-luxury-white border border-luxury-gold/30 px-3 py-2 rounded cursor-pointer hover:border-luxury-gold transition">
                <option>All Prices</option>
                <option>Under $50K</option>
                <option>$50K - $100K</option>
                <option>$100K - $250K</option>
                <option>$250K+</option>
              </select>

              <select className="bg-luxury-black/50 text-luxury-white border border-luxury-gold/30 px-3 py-2 rounded cursor-pointer hover:border-luxury-gold transition">
                <option>All Colors</option>
                <option>Yellow</option>
                <option>Black</option>
                <option>Red</option>
                <option>White</option>
              </select>

              <button className="btn-primary w-full text-sm">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
