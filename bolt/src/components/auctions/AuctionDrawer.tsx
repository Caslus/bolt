

import Countdown from "./Countdown";
import AuctionImage from "./AuctionImage";
import { useEffect, useState } from "react";


export default function AuctionDrawer({ auction, open, onClose }: {
  auction: any;
  open: boolean;
  onClose: () => void;
}) {
  const [visible, setVisible] = useState(open);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      setClosing(false);
    } else if (visible) {
      setClosing(true);
      const timeout = setTimeout(() => {
        setVisible(false);
        setClosing(false);
      }, 250); // match animation duration
      return () => clearTimeout(timeout);
    }
  }, [open]);

  if (!visible) return null;

  return (
    <div className="">
      <aside
        className={`fixed right-0 top-0 w-full max-w-md h-screen bg-base-200 shadow-xl overflow-y-auto z-30 transition-transform duration-250 ${closing ? 'animate-slide-out-right' : 'animate-slide-in-right'}`}
      >
        <div className="relative w-full aspect-4/3">
          <AuctionImage
            src={`https://picsum.photos/seed/${auction.id}/400/300`}
            alt="Car image"
            aspectClassName="aspect-4/3"
          />
          <button
            className="btn btn-sm btn-circle absolute top-2 right-2 bg-base-100/80 hover:bg-base-100/90 text-base-content backdrop-blur"
            style={{ boxShadow: '0 4px 16px rgba(0,0,0,0.25)', zIndex: 50 }}
            onClick={onClose}
            aria-label="Close drawer"
          >✕</button>
        </div>
        <div className="p-6 pt-4">
          <h2 className="text-2xl font-bold mb-2">{auction.brand} {auction.model} <span className="badge badge-neutral ml-2">{auction.year}</span></h2>
          <div className="mb-2"><b>Current Bid:</b> <span className="text-primary font-bold">${auction.currentBid}</span></div>
          <div className="mb-2"><b>FIPE Price:</b> ${auction.fipePrice}</div>
          <div className="mb-2"><b>Mileage:</b> {auction.mileage} mi</div>
          <div className="mb-2"><b>Ends At:</b> {new Date(auction.endsAt).toLocaleString()}</div>
          <div className="mb-2"><b>Time Left:</b> <Countdown endsAt={auction.endsAt} /></div>
          <div className="mb-2"><b>URL:</b> <a href={auction.url} target="_blank" rel="noopener noreferrer" className="link link-primary">Visit Auction</a></div>
          <div className="mb-2"><b>ID:</b> {auction.id}</div>
        </div>

        <div className="p-6 grid">
          <button className="btn btn-error w-[90%] justify-self-center">Stop monitoring</button>
        </div>
      </aside>
      <style>{`
        @keyframes slide-in-right {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes slide-out-right {
          from { transform: translateX(0); }
          to { transform: translateX(100%); }
        }
        .animate-slide-in-right {
          animation: slide-in-right 0.25s cubic-bezier(.4,0,.2,1);
        }
        .animate-slide-out-right {
          animation: slide-out-right 0.25s cubic-bezier(.4,0,.2,1);
        }
      `}</style>
    </div>
  );
}
