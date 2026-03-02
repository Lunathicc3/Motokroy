"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiHome, FiPlus, FiList, FiMessageSquare, FiLogOut } from "react-icons/fi";

export default function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <aside className="w-64 bg-luxury-dark border-r-2 border-luxury-gold min-h-screen flex flex-col p-6">
      {/* Logo */}
      <Link href="/admin" className="flex items-center space-x-2 mb-12">
        <div className="w-10 h-10 bg-luxury-gold rounded-none flex items-center justify-center">
          <span className="text-luxury-black font-serif font-bold text-lg">M</span>
        </div>
        <span className="text-lg font-serif font-bold text-luxury-gold">ADMIN</span>
      </Link>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        <NavLink
          href="/admin"
          icon={FiHome}
          label="Dashboard"
          active={isActive("/admin")}
        />
        <NavLink
          href="/admin/create"
          icon={FiPlus}
          label="Create Auction"
          active={isActive("/admin/create")}
        />
        <NavLink
          href="/admin/auctions"
          icon={FiList}
          label="Manage Auctions"
          active={isActive("/admin/auctions")}
        />
        <NavLink
          href="/admin/messages"
          icon={FiMessageSquare}
          label="Messages"
          active={isActive("/admin/messages")}
        />
      </nav>

      {/* Logout */}
      <button className="btn-secondary w-full flex items-center justify-center gap-2 text-sm">
        <FiLogOut size={18} />
        Logout
      </button>
    </aside>
  );
}

interface NavLinkProps {
  href: string;
  icon: React.ComponentType<{ size: number }>;
  label: string;
  active: boolean;
}

function NavLink({ href, icon: Icon, label, active }: NavLinkProps) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 px-4 py-3 rounded transition ${
        active
          ? "bg-luxury-gold/20 border-l-4 border-luxury-gold text-luxury-gold"
          : "text-luxury-white/70 hover:text-luxury-gold hover:bg-luxury-gold/10"
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </Link>
  );
}
