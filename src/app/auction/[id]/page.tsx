import AuctionDetailClient from "@/components/AuctionDetailClient";

export const metadata = {
  title: "Auction Details - Motokroy.complex",
  description: "View detailed information about premium car auction",
};

export default function AuctionPage({ params }: { params: { id: string } }) {
  return <AuctionDetailClient id={params.id} />;
}
