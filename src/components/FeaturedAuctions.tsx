"use client";

import Link from "next/link";
import { FiHeart, FiMessageCircle } from "react-icons/fi";
import { useState } from "react";

interface AuctionCard {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  image: string;
  condition: string;
  endsIn: string;
  bids: number;
}

const mockAuctions: AuctionCard[] = [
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
  },
];

export default function FeaturedAuctions() {
  const [favorites, setFavorites] = useState<number[]>([]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]
    );
  };

  return (
    <section className="bg-luxury-black py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="section-title mb-2">Featured Auctions</h2>
          <p className="text-luxury-white/70 text-lg">
            Discover our most sought-after premium vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockAuctions.map((auction) => (
            <div
              key={auction.id}
              className="glass-effect overflow-hidden card-hover group"
            >
              {/* Image Container */}
              <div className="relative h-64 bg-luxury-dark overflow-hidden">
                <div
                  className="w-full h-full bg-cover bg-center group-hover:scale-110 transition duration-500"
                  style={{ backgroundImage: `url(${auction.image})` }}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="bg-luxury-gold/90 text-luxury-black px-3 py-1 text-xs font-bold rounded-none">
                    {auction.condition}
                  </span>
                  <span className="bg-luxury-dark/80 border border-luxury-gold text-luxury-gold px-3 py-1 text-xs font-bold rounded-none">
                    {auction.endsIn}
                  </span>
                </div>

                {/* Favorite button */}
                <button
                  onClick={() => toggleFavorite(auction.id)}
                  className="absolute top-4 right-4 bg-luxury-black/80 p-2 rounded-full hover:bg-luxury-gold/20 transition"
                >
                  <FiHeart
                    size={20}
                    className={
                      favorites.includes(auction.id)
                        ? "fill-luxury-gold text-luxury-gold"
                        : "text-luxury-gold"
                    }
                  />
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-serif font-bold text-luxury-white mb-1">
                    {auction.year} {auction.brand}
                  </h3>
                  <p className="text-luxury-white/70 text-sm">{auction.model}</p>
                </div>

                <div className="mb-4 pb-4 border-b border-luxury-gold/20">
                  <p className="text-2xl font-bold text-luxury-gold">
                    ${auction.price.toLocaleString()}
                  </p>
                  <p className="text-sm text-luxury-white/60">{auction.bids} bids</p>
                </div>

                <div className="flex gap-3">
                  <Link
                    href={`/auction/${auction.id}`}
                    className="flex-1 btn-primary text-xs text-center"
                  >
                    View Details
                  </Link>
                  <button className="btn-secondary p-2 flex-1 flex items-center justify-center gap-2 text-xs">
                    <FiMessageCircle size={16} />
                    Message
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/browse" className="btn-primary">
            View All Auctions
          </Link>
        </div>
      </div>
    </section>
  );
}
