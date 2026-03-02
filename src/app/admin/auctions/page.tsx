"use client";

import { useState } from "react";
import { FiEdit, FiTrash2, FiEye } from "react-icons/fi";

interface Auction {
  id: number;
  brand: string;
  model: string;
  year: number;
  price: number;
  views: number;
  bids: number;
  status: "Active" | "Ending Soon" | "Ended";
  endsIn: string;
}

const mockAuctions: Auction[] = [
  {
    id: 1,
    brand: "Ferrari",
    model: "F8 Tributo",
    year: 2023,
    price: 250000,
    views: 342,
    bids: 12,
    status: "Active",
    endsIn: "2 days",
  },
  {
    id: 2,
    brand: "Lamborghini",
    model: "Revuelto",
    year: 2024,
    price: 420000,
    views: 189,
    bids: 8,
    status: "Ending Soon",
    endsIn: "1 day",
  },
  {
    id: 3,
    brand: "Porsche",
    model: "911 Turbo S",
    year: 2023,
    price: 180000,
    views: 256,
    bids: 15,
    status: "Active",
    endsIn: "3 days",
  },
];

export default function ManageAuctionsPage() {
  const [auctions] = useState(mockAuctions);
  const [filter, setFilter] = useState("all");

  const filteredAuctions = auctions.filter((auction) => {
    if (filter === "active") return auction.status === "Active";
    if (filter === "ending") return auction.status === "Ending Soon";
    if (filter === "ended") return auction.status === "Ended";
    return true;
  });

  return (
    <main className="bg-luxury-black min-h-screen p-8">
      <div className="max-w-6xl">
        <h1 className="text-4xl font-serif font-bold text-luxury-white mb-2">
          Manage Auctions
        </h1>
        <p className="text-luxury-white/60 mb-8">View and manage your listings</p>

        {/* Filters */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {[
            { label: "All", value: "all" },
            { label: "Active", value: "active" },
            { label: "Ending Soon", value: "ending" },
            { label: "Ended", value: "ended" },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded transition ${
                filter === option.value
                  ? "btn-primary"
                  : "btn-secondary text-sm"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* Auctions Table */}
        <div className="glass-effect rounded-lg overflow-hidden border border-luxury-gold/20">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-luxury-gold/20 bg-luxury-gold/10">
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Vehicle
                  </th>
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Price
                  </th>
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Views
                  </th>
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Bids
                  </th>
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Ends In
                  </th>
                  <th className="px-6 py-4 text-right text-luxury-gold font-semibold text-sm uppercase tracking-widest">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredAuctions.map((auction) => (
                  <tr
                    key={auction.id}
                    className="border-b border-luxury-gold/10 hover:bg-luxury-gold/5 transition"
                  >
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-luxury-white font-semibold">
                          {auction.year} {auction.brand} {auction.model}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-luxury-gold font-bold">
                        ${auction.price.toLocaleString()}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-luxury-white flex items-center gap-2">
                        <FiEye size={16} className="text-luxury-gold" />
                        {auction.views}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-luxury-white">{auction.bids} bids</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded text-xs font-bold uppercase tracking-wider ${
                          auction.status === "Active"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : auction.status === "Ending Soon"
                            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30"
                            : "bg-red-500/20 text-red-400 border border-red-500/30"
                        }`}
                      >
                        {auction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-luxury-white/70">{auction.endsIn}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-end gap-2">
                        <button className="p-2 bg-luxury-gold/20 rounded hover:bg-luxury-gold/40 transition text-luxury-gold">
                          <FiEdit size={18} />
                        </button>
                        <button className="p-2 bg-red-500/20 rounded hover:bg-red-500/40 transition text-red-400">
                          <FiTrash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredAuctions.length === 0 && (
            <div className="text-center py-12">
              <p className="text-luxury-white/60">No auctions found.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
