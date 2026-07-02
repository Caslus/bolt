import Countdown from "./Countdown";
import AuctionImage from "./AuctionImage";

export default function CarAuctionCard({ auction, onClick }: {
  auction: any;
  onClick?: () => void;
}) {
  return (
    <div
      className="card card-bordered shadow-xl bg-base-100 w-full max-w-xs mx-auto
      cursor-pointer hover:shadow-2xl transition-shadow"
      onClick={e => {
        if ((e.target as HTMLElement).closest("a[data-visit]")) return;
        onClick && onClick();
      }}
      tabIndex={0}
      role="button"
    >
      <div className="image-full w-full h-60">
        <AuctionImage
          src={`https://picsum.photos/seed/${auction.id}/400/240`}
          alt="Car image"
          aspectClassName="h-60"
        />
      </div>
      <div className="card-body">
        <h2 className="card-title text-lg font-bold mb-1 flex items-center gap-2">
          {auction.brand} {auction.model}
          <span className="badge badge-neutral">{auction.year}</span>
        </h2>
        <div className="text-sm mb-2 space-y-1">
          <div>
            Mileage: <span className="font-semibold">{auction.mileage} mi</span>
          </div>
          <div>
            FIPE: <span className="font-semibold">${auction.fipePrice}</span>
          </div>
          <div>
            Ends in: {" "}
            <Countdown endsAt={auction.endsAt} />
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pb-2 px-2">
          <div>
            <span className="text-2xl font-extrabold text-primary">${auction.currentBid}</span>
            <span className="ml-2 text-xs text-base-content/60">Current Bid</span>
          </div>
          <a
            className="btn btn-primary btn-sm"
            href={auction.url}
            target="_blank"
            rel="noopener noreferrer"
            data-visit
            tabIndex={0}
            onClick={e => e.stopPropagation()}
          >
            Visit
          </a>
        </div>
      </div>
    </div>
  );
}
