
import React, { useState, useEffect } from 'react';
import EditableInput from './EditableInput';
import { actions } from "astro:actions";

export default function SettingsForm() {
    const [form, setForm] = useState({ crawlerAddress: '' });
    const [initial, setInitial] = useState({ crawlerAddress: '' });
    const [loading, setLoading] = useState(true);
    const [success, setSuccess] = useState(false);
    const [editable, setEditable] = useState({ crawlerAddress: false });
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        (async () => {
            const result = await actions.settings.getSettings();
            let crawlerAddress = '';
            if (result && result.data) {
                crawlerAddress = (result.data as Record<string, string | null>)["crawlerAddress"] || '';
            }
            const loaded = {
                crawlerAddress,
            };
            setForm(loaded);
            setInitial(loaded);
            setLoading(false);
        })();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleEdit = (field: 'crawlerAddress') => {
        setEditable((prev) => {
            if (prev[field]) {
                setForm((f) => ({ ...f, [field]: initial[field] }));
                return { ...prev, [field]: false };
            } else {
                return { ...prev, [field]: true };
            }
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSuccess(false);
        setSaving(true);
        const minDelay = (ms: number) => new Promise(res => setTimeout(res, ms));
        const start = Date.now();
        const changed: Record<string, string> = {};
        (['crawlerAddress'] as const).forEach((key) => {
            if (form[key] !== initial[key]) {
                changed[key] = form[key];
            }
        });
        if (Object.keys(changed).length > 0) {
            await actions.settings.updateSettings(changed);
            setInitial({ ...form });
        }
        const elapsed = Date.now() - start;
        if (elapsed < 500) {
            await minDelay(500 - elapsed);
        }
        setSuccess(true);
        setEditable({ crawlerAddress: false });
        setSaving(false);
    };

    if (loading) {
        return (
            <form className="space-y-4 w-full sm:w-full md:w-full lg:max-w-lg xl:max-w-xl animate-pulse">
                <div className="h-8 w-40 skeleton mb-4" />
                {[1, 2, 3, 4].map((i) => (
                    <div key={i}>
                        <div className="h-5 w-32 skeleton mb-2" />
                        <div className="h-12 w-full skeleton rounded mb-4" />
                    </div>
                ))}
                <div className="flex items-center justify-end mt-6 gap-2">
                    <div className="h-10 w-24 skeleton rounded" />
                </div>
            </form>
        );
    }

    const hasChanges = form.crawlerAddress !== initial.crawlerAddress;

    return (
        <form onSubmit={handleSubmit} className="space-y-4 w-full sm:w-full md:w-full lg:max-w-lg xl:max-w-xl">
            <h1 className="text-2xl font-bold mb-4">Settings</h1>
            <EditableInput
                label="Crawler Address"
                name="crawlerAddress"
                value={form.crawlerAddress}
                onChange={handleChange}
                disabled={!editable.crawlerAddress}
                onEdit={() => handleEdit('crawlerAddress')}
                description="The address where the crawler service is running. Default is http://localhost:1982."
                placeholder="http://localhost:1982"
            />
            <div className="flex items-center justify-end mt-6 gap-2">
                {success && (
                    <span className="flex items-center text-success text-sm animate-fade-in mr-3">
                        <svg className="w-5 h-5 mr-1 text-success" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Settings saved
                    </span>
                )}
                <button className="btn btn-primary" type="submit" disabled={saving || !hasChanges}>
                    {saving ? (
                        <span className="loading loading-spinner loading-xs mr-2"></span>
                    ) : null}
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    );
}
