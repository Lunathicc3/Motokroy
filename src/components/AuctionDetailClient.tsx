"use client";

import { useState } from "react";
import Link from "next/link";
import { FiHeart, FiMessageCircle, FiShare2, FiClock, FiTrendingUp } from "react-icons/fi";

export default function AuctionDetailClient({ id }: { id: string }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock data
  const auction = {
    id,
    brand: "Ferrari",
    model: "F8 Tributo",
    year: 2023,
    price: 250000,
    images: [
      "https://images.unsplash.com/photo-1619405399517-d4b1a91ba038?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1605559424843-9e4c3febfe3d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=800&h=600&fit=crop",
    ],
    condition: "Pristine",
    mileage: 500,
    endsIn: "2 days, 14 hours",
    bids: 12,
    location: "New York, NY",
    seller: "Premium Motors Inc.",
    sellerRating: 4.8,
    specs: [
      { label: "Engine", value: "3.9L Twin-Turbo V8" },
      { label: "Power", value: "710 hp" },
      { label: "Acceleration", value: "0-60 in 2.9s" },
      { label: "Transmission", value: "7-Speed DCT" },
      { label: "Top Speed", value: "211 mph" },
      { label: "Interior", value: "Rosso Corsa Leather" },
    ],
    description:
      "Immaculate 2023 Ferrari F8 Tributo in stunning Rosso Corsa with only 500 miles. This extraordinary machine represents the pinnacle of automotive engineering. Furnished with complete service history, extended warranty, and all original documentation.",
  };

  return (
    <main className="bg-luxury-black min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center gap-2 text-sm text-luxury-white/60">
          <Link href="/" className="hover:text-luxury-gold transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/browse" className="hover:text-luxury-gold transition">
            Browse
          </Link>
          <span>/</span>
          <span className="text-luxury-gold">{auction.brand} {auction.model}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left - Images */}
          <div className="lg:col-span-2">
            {/* Main Image */}
            <div className="mb-6 glass-effect overflow-hidden rounded-lg h-96 md:h-[500px]">
              <img
                src={auction.images[selectedImage]}
                alt={`${auction.brand} ${auction.model}`}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnail Gallery */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
              {auction.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`flex-shrink-0 w-24 h-24 rounded-lg border-2 transition overflow-hidden ${
                    selectedImage === idx
                      ? "border-luxury-gold"
                      : "border-luxury-gold/30 hover:border-luxury-gold"
                  }`}
                >
                  <img
                    src={img}
                    alt={`View ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Details Tabs */}
            <div className="glass-effect p-8 rounded-lg">
              <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {auction.specs.map((spec, idx) => (
                  <div key={idx}>
                    <p className="text-luxury-white/60 text-sm mb-1">{spec.label}</p>
                    <p className="text-luxury-white font-semibold">{spec.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="glass-effect p-8 rounded-lg mt-8">
              <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-4">
                About This Vehicle
              </h2>
              <p className="text-luxury-white/80 leading-relaxed mb-6">
                {auction.description}
              </p>

              <div className="border-t border-luxury-gold/20 pt-6 mt-6">
                <h3 className="text-lg font-bold text-luxury-gold mb-4">
                  Auction History
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-luxury-white/60">Current Bid</span>
                    <span className="text-2xl font-bold text-luxury-gold">
                      ${auction.price.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-luxury-white/60">Total Bids</span>
                    <span className="text-luxury-white font-semibold">
                      {auction.bids} bids
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Sidebar */}
          <div className="lg:col-span-1">
            {/* Auction Card */}
            <div className="glass-effect p-8 rounded-lg sticky top-24 mb-6">
              {/* Title */}
              <h1 className="text-3xl font-serif font-bold text-luxury-white mb-2">
                {auction.year}
              </h1>
              <h2 className="text-3xl font-serif font-bold text-luxury-gold mb-6">
                {auction.brand} {auction.model}
              </h2>

              {/* Price */}
              <div className="mb-6 pb-6 border-b border-luxury-gold/20">
                <p className="text-luxury-white/60 text-sm mb-2">Current Bid</p>
                <p className="text-4xl font-bold text-luxury-gold">
                  ${auction.price.toLocaleString()}
                </p>
              </div>

              {/* Auction Details */}
              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3">
                  <FiClock className="text-luxury-gold" size={20} />
                  <div>
                    <p className="text-luxury-white/60 text-xs">Ends In</p>
                    <p className="text-luxury-white font-semibold">{auction.endsIn}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <FiTrendingUp className="text-luxury-gold" size={20} />
                  <div>
                    <p className="text-luxury-white/60 text-xs">Total Bids</p>
                    <p className="text-luxury-white font-semibold">{auction.bids}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="bg-luxury-gold/20 border border-luxury-gold text-luxury-gold px-3 py-1 text-xs font-bold rounded">
                    {auction.condition}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mb-6">
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="flex-1 btn-secondary p-3 flex items-center justify-center gap-2"
                >
                  <FiHeart
                    size={18}
                    className={isFavorite ? "fill-luxury-gold" : ""}
                  />
                  Save
                </button>
                <button className="flex-1 btn-secondary p-3 flex items-center justify-center gap-2">
                  <FiShare2 size={18} />
                </button>
              </div>

              {/* Message Button */}
              <button className="w-full btn-primary p-3 flex items-center justify-center gap-2 mb-6">
                <FiMessageCircle size={18} />
                Message Seller
              </button>

              {/* Seller Info */}
              <div className="border-t border-luxury-gold/20 pt-6">
                <p className="text-luxury-white/60 text-xs mb-2">SELLER</p>
                <p className="text-luxury-white font-semibold mb-1">{auction.seller}</p>
                <div className="flex items-center gap-2">
                  <div className="flex text-luxury-gold">
                    {[...Array(5)].map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <span className="text-luxury-white/60 text-sm">
                    {auction.sellerRating}
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="mt-6 pt-6 border-t border-luxury-gold/20">
                <p className="text-luxury-white/60 text-xs mb-2">LOCATION</p>
                <p className="text-luxury-white font-semibold">{auction.location}</p>
              </div>
            </div>

            {/* Info Box */}
            <div className="glass-effect p-6 rounded-lg text-sm">
              <h3 className="text-luxury-gold font-bold mb-3 uppercase text-xs tracking-widest">
                About This Auction
              </h3>
              <ul className="space-y-2 text-luxury-white/70">
                <li>✓ Verified seller with 98% positive feedback</li>
                <li>✓ Complete service history included</li>
                <li>✓ 7-day money-back guarantee</li>
                <li>✓ Ship nationwide</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
