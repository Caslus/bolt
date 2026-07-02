
import { useState, Suspense, use } from "react";
import CarAuctionCard from "./CarAuctionCard";
import AuctionDrawer from "./AuctionDrawer";
import { actions } from 'astro:actions';

const carAuctionsData = actions.auction.getAuctions({});

function CarAuctionsCards({ onSelect }: { onSelect: (auction: any) => void }) {
  const carAuctions = use(carAuctionsData);
  if (carAuctions.error) {
    return <div className="text-red-500">Failed to load auctions.</div>;
  }

  if ((carAuctions.data ?? []).length === 0) {
    const openAddAuctionModal = () => {
      const modalInput = document.getElementById('add-auction-modal') as HTMLInputElement | null;
      if (modalInput) modalInput.checked = true;
    };
    return <div className="text-base-content/60">No auctions found. Please add an auction by clicking the "+" button in the bottom right corner
      or by <button type="button" className="link link-primary" onClick={openAddAuctionModal}>clicking here</button></div>;
  }

  return (
    <div
      className="grid gap-4 w-full"
      style={{
        gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
        alignItems: 'start',
      }}
    >
      {(carAuctions.data ?? []).map((auction) => (
        <CarAuctionCard
          key={auction.id}
          auction={auction}
          onClick={() => onSelect(auction)}
        />
      ))}
    </div>
  );
}

function AuctionGridPlaceholder() {
  return (
    <div className="grid gap-3 flex-1" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))' }}>
      {Array.from({ length: 6 }).map((_, index) => (
        <div
          key={index}
          className="card card-bordered shadow-xl bg-base-100 w-full max-w-xs mx-auto"
        >
          <div className="skeleton h-60 w-full"></div>
          <div className="card-body">
            <div className="skeleton h-6 w-3/4 mb-4 rounded"></div>
            <div className="skeleton h-4 w-full mb-2 rounded"></div>
            <div className="skeleton h-4 w-5/6 mb-2 rounded"></div>
            <div className="skeleton h-4 w-2/3 mb-4 rounded"></div>
            <div className="skeleton h-10 w-1/2 rounded"></div>
          </div>
        </div>
      ))}
    </div>
  );
}

import { useEffect } from "react";

export default function AuctionGrid() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedAuction, setSelectedAuction] = useState<any>(null);

  return (
    <Suspense fallback={<AuctionGridPlaceholder />}>
      <div className="flex w-full items-start flex-col gap-2">
        <div className="flex w-full items-start">
          <CarAuctionsCards onSelect={auction => { setSelectedAuction(auction); setDrawerOpen(true); }} />
          <div
            className={`${drawerOpen ? 'max-w-md w-full' : 'max-w-0 w-0'} overflow-hidden`}
            style={{ minWidth: drawerOpen ? 320 : 0 }}
          >
            <AuctionDrawer
              auction={selectedAuction}
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
            />
          </div>
        </div>
      </div>
    </Suspense>
  );
}