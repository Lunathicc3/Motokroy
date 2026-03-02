"use client";

import { useState } from "react";
import Link from "next/link";
import { FiFilter, FiHeart, FiMessageCircle } from "react-icons/fi";

interface AuctionItem {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  condition: string;
  endsIn: string;
  bids: number;
  mileage: number;
}

const allAuctions: AuctionItem[] = [
  {
    id: 1,
    brand: "Ferrari",
    model: "F8 Tributo",
    year: 2023,
    price: 250000,
    image: "https://images.unsplash.com/photo-1619405399517-d4b1a91ba038?w=500&h=500&fit=crop",
    condition: "Pristine",
    endsIn: "2 days",
    bids: 12,
    mileage: 500,
  },
  {
    id: 2,
    brand: "Lamborghini",
    model: "Revuelto",
    year: 2024,
    price: 420000,
    image: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=500&h=500&fit=crop",
    condition: "Factory New",
    endsIn: "1 day",
    bids: 8,
    mileage: 0,
  },
  {
    id: 3,
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2023,
    price: 180000,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500&h=500&fit=crop",
    condition: "Excellent",
    endsIn: "3 days",
    bids: 15,
    mileage: 1200,
  },
  {
    id: 4,
    brand: "Mercedes-AMG",
    model: "GT63 4-Door",
    year: 2022,
    price: 145000,
    image: "https://images.unsplash.com/photo-1566023967268-de4f4ea8bc07?w=500&h=500&fit=crop",
    condition: "Very Good",
    endsIn: "5 days",
    bids: 6,
    mileage: 8500,
  },
  {
    id: 5,
    brand: "BMW",
    model: "M440i xDrive",
    year: 2024,
    price: 89000,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop",
    condition: "New",
    endsIn: "4 days",
    bids: 11,
    mileage: 50,
  },
  {
    id: 6,
    brand: "Audi",
    model: "RS e-tron GT",
    year: 2024,
    price: 105000,
    image: "https://images.unsplash.com/photo-1529821062835-fd7dbe299f79?w=500&h=500&fit=crop",
    condition: "Pristine",
    endsIn: "2 days",
    bids: 9,
    mileage: 100,
  },
];

export default function BrowseClient() {
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFilters, setShowFilters] = useState(false);
  const [filteredAuctions, setFilteredAuctions] = useState(allAuctions);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <main className="bg-luxury-black min-h-screen pt-8 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-luxury-white mb-2">
          Browse Auctions
        </h1>
        <p className="text-luxury-white/60 mb-8">Showing {filteredAuctions.length} premium vehicles</p>

        {/* Filter Toggle Mobile */}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="md:hidden mb-6 btn-secondary flex items-center gap-2"
        >
          <FiFilter size={18} />
          Filters
        </button>

        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar Filter */}
          <div className={`md:col-span-1 ${showFilters ? "block" : "hidden"} md:block`}>
            <div className="glass-effect p-6 sticky top-24">
              <h3 className="text-luxury-gold font-bold mb-6 uppercase text-sm tracking-widest">
                Filters
              </h3>

              {/* Price Range */}
              <div className="mb-6">
                <label className="block text-luxury-white text-sm font-semibold mb-3">
                  Price Range
                </label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  className="w-full accent-luxury-gold"
                />
              </div>

              {/* Brand */}
              <div className="mb-6">
                <label className="block text-luxury-white text-sm font-semibold mb-3">
                  Brand
                </label>
                <select className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-3 py-2 rounded cursor-pointer">
                  <option>All Brands</option>
                  <option>Ferrari</option>
                  <option>Lamborghini</option>
                  <option>Porsche</option>
                  <option>Mercedes</option>
                  <option>BMW</option>
                  <option>Audi</option>
                </select>
              </div>

              {/* Condition */}
              <div className="mb-6">
                <label className="block text-luxury-white text-sm font-semibold mb-3">
                  Condition
                </label>
                <div className="space-y-2">
                  {["Factory New", "Pristine", "Excellent", "Very Good"].map((cond) => (
                    <label key={cond} className="flex items-center text-sm cursor-pointer">
                      <input type="checkbox" className="accent-luxury-gold mr-2" />
                      <span className="text-luxury-white/70">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Auction Status */}
              <div>
                <label className="block text-luxury-white text-sm font-semibold mb-3">
                  Ending Soon
                </label>
                <label className="flex items-center text-sm cursor-pointer">
                  <input type="checkbox" className="accent-luxury-gold mr-2" />
                  <span className="text-luxury-white/70">24 hours or less</span>
                </label>
              </div>
            </div>
          </div>

          {/* Auctions Grid */}
          <div className="md:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAuctions.map((auction) => (
                <div
                  key={auction.id}
                  className="glass-effect overflow-hidden card-hover group"
                >
                  {/* Image Container */}
                  <div className="relative h-56 bg-luxury-dark overflow-hidden">
                    <div
                      className="w-full h-full bg-cover bg-center group-hover:scale-110 transition duration-500"
                      style={{ backgroundImage: `url(${auction.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex gap-2">
                      <span className="bg-luxury-gold/90 text-luxury-black px-2 py-1 text-xs font-bold rounded-none">
                        {auction.condition}
                      </span>
                      <span className="bg-luxury-dark/80 border border-luxury-gold text-luxury-gold px-2 py-1 text-xs font-bold rounded-none">
                        {auction.endsIn}
                      </span>
                    </div>

                    {/* Favorite */}
                    <button
                      onClick={() => toggleFavorite(auction.id)}
                      className="absolute top-3 right-3 bg-luxury-black/80 p-2 rounded-full hover:bg-luxury-gold/20 transition"
                    >
                      <FiHeart
                        size={18}
                        className={
                          favorites.includes(auction.id)
                            ? "fill-luxury-gold text-luxury-gold"
                            : "text-luxury-gold"
                        }
                      />
                    </button>
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-serif font-bold text-luxury-white mb-1 text-sm">
                      {auction.year} {auction.brand} {auction.model}
                    </h3>
                    <p className="text-xs text-luxury-white/60 mb-3">
                      {auction.mileage.toLocaleString()} miles
                    </p>

                    <div className="mb-4 pb-4 border-b border-luxury-gold/20">
                      <p className="text-xl font-bold text-luxury-gold">
                        ${auction.price.toLocaleString()}
                      </p>
                      <p className="text-xs text-luxury-white/60">{auction.bids} bids</p>
                    </div>

                    <div className="flex gap-2">
                      <Link
                        href={`/auction/${auction.id}`}
                        className="flex-1 btn-primary text-xs text-center py-2"
                      >
                        Details
                      </Link>
                      <button className="btn-secondary p-2 flex-1 flex items-center justify-center gap-1 text-xs">
                        <FiMessageCircle size={14} />
                        Message
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* No results */}
            {filteredAuctions.length === 0 && (
              <div className="text-center py-20">
                <p className="text-luxury-white/60 text-lg">
                  No auctions found. Try adjusting your filters.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
