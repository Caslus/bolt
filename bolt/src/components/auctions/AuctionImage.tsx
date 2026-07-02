import React, { useState } from 'react';

interface AuctionImageProps {
    src: string;
    alt?: string;
    className?: string;
    skeletonClassName?: string;
    aspectClassName?: string;
}

export default function AuctionImage({ src, alt = '', className = '', skeletonClassName = '', aspectClassName = '' }: AuctionImageProps) {
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);

    return (
        <div className={`relative w-full rounded-xl ${aspectClassName}`.trim()}>
            {!imgLoaded && !imgError && (
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <div className={`skeleton w-full h-full rounded-xl ${skeletonClassName}`.trim()} />
                </div>
            )}
            {!imgError ? (
                <img
                    src={src}
                    alt={alt}
                    className={`w-full h-full object-cover transition-opacity duration-300 absolute inset-0 rounded-xl ${className}`.trim()}
                    style={{ opacity: imgLoaded ? 1 : 0, zIndex: 20, position: 'absolute' }}
                    loading="lazy"
                    onLoad={() => setImgLoaded(true)}
                    onError={() => setImgError(true)}
                />
            ) : (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-base-200">
                    <svg className="w-12 h-12 text-base-content/40 mb-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 7V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1m16-10-4.586 4.586a2 2 0 0 1-2.828 0L7 9m5 3v4m0 0h4m-4 0H7" />
                    </svg>
                    <span className="text-xs text-base-content/40">Image unavailable</span>
                </div>
            )}
        </div>
    );
}
