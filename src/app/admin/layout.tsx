import AdminSidebar from "@/components/AdminSidebar";

export const metadata = {
  title: "Admin Dashboard - Motokroy.complex",
  description: "Manage auctions and listings",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}
