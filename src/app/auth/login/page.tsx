"use client";

import Link from "next/link";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <main className="bg-luxury-black min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md glass-effect p-8 rounded-lg border border-luxury-gold/20">
        <h1 className="text-3xl font-serif font-bold text-luxury-white text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-center text-luxury-white/60 mb-8">
          Sign in to your admin account
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-luxury-white font-semibold mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@motokroy.com"
              className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-luxury-white font-semibold mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-luxury-dark border border-luxury-gold/30 text-luxury-white px-4 py-3 rounded focus:border-luxury-gold outline-none transition"
              required
            />
          </div>

          <button type="submit" className="w-full btn-primary">
            Sign In
          </button>
        </form>

        <p className="text-center text-luxury-white/60 text-sm mt-6">
          Need help?{" "}
          <Link href="/contact" className="text-luxury-gold hover:text-yellow-300 transition">
            Contact support
          </Link>
        </p>
      </div>
    </main>
  );
}
