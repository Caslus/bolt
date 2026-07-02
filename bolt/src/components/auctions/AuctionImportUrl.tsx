import { actions } from 'astro:actions';
import React, { useState, useRef } from 'react';

export default function AuctionImportUrl() {
    const [url, setUrl] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [touched, setTouched] = useState(false);
    const [loading, setLoading] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        const { data, error } = await actions.auction.addAuction({ url });
        if (error) {
            setError(error.message || "Failed to import auction.");
        } else {
            setUrl("");
            setTouched(false);
            setError(null);
            if (formRef.current) {
                formRef.current.dispatchEvent(new CustomEvent('auction-imported', { bubbles: true }));
            }
            setTimeout(() => {
                window.location.reload();
            }, 100);
        }
        setLoading(false);
    };

    return (
        <form className="flex flex-col gap-4" onSubmit={handleSubmit} ref={formRef}>
            <fieldset className="fieldset">
                <legend className="fieldset-legend">Auction URL</legend>
                <input
                    type="url"
                    className="input w-full"
                    required
                    placeholder="https://example.com/"
                    value={url}
                    onChange={e => { setUrl(e.target.value); setTouched(true); }}
                    onBlur={() => setTouched(true)}
                />
            </fieldset>
            <div className="flex justify-end">
                {error && <div className="text-red-400 mr-auto self-center">{error}</div>}
                <button
                    className="btn btn-primary"
                    type="submit"
                    disabled={loading || url.trim() === "" || !touched}
                >
                    {loading ? (
                        <span className="loading loading-spinner loading-xs mr-2"></span>
                    ) : null}
                    {loading ? 'Importing...' : 'Import'}
                </button>
            </div>
        </form>
    );
}
