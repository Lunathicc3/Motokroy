"use client";

import { FiTrendingUp, FiEye, FiMessageSquare, FiCheckCircle } from "react-icons/fi";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    {
      label: "Active Auctions",
      value: "14",
      icon: FiTrendingUp,
      color: "text-luxury-gold",
    },
    {
      label: "Total Views",
      value: "2,847",
      icon: FiEye,
      color: "text-luxury-gold",
    },
    {
      label: "Messages",
      value: "42",
      icon: FiMessageSquare,
      color: "text-luxury-gold",
    },
    {
      label: "Sold Vehicles",
      value: "28",
      icon: FiCheckCircle,
      color: "text-luxury-gold",
    },
  ];

  return (
    <main className="bg-luxury-black min-h-screen p-8">
      <div>
        <h1 className="text-4xl font-serif font-bold text-luxury-white mb-2">
          Admin Dashboard
        </h1>
        <p className="text-luxury-white/60 mb-12">Welcome back, Admin</p>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="glass-effect p-6 rounded-lg border border-luxury-gold/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-luxury-white/80 text-sm font-semibold">
                    {stat.label}
                  </h3>
                  <Icon className={`${stat.color}`} size={24} />
                </div>
                <p className="text-3xl font-bold text-luxury-gold">{stat.value}</p>
              </div>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-4">
              Create New Auction
            </h2>
            <p className="text-luxury-white/70 mb-6">
              List a new premium vehicle on the marketplace.
            </p>
            <Link href="/admin/create" className="btn-primary">
              Start Listing
            </Link>
          </div>

          <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
            <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-4">
              Manage Auctions
            </h2>
            <p className="text-luxury-white/70 mb-6">
              View and manage all your active listings.
            </p>
            <Link href="/admin/auctions" className="btn-secondary">
              View All
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="glass-effect p-8 rounded-lg border border-luxury-gold/20">
          <h2 className="text-2xl font-serif font-bold text-luxury-gold mb-6">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[
              {
                title: "New bid on 2023 Ferrari F8",
                time: "2 hours ago",
              },
              {
                title: "Message from buyer: John Smith",
                time: "4 hours ago",
              },
              {
                title: "Vehicle sold: 2024 Lamborghini Revuelto",
                time: "1 day ago",
              },
            ].map((activity, idx) => (
              <div
                key={idx}
                className="flex justify-between items-center py-3 border-b border-luxury-gold/10 last:border-0"
              >
                <p className="text-luxury-white">{activity.title}</p>
                <p className="text-luxury-white/50 text-sm">{activity.time}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
