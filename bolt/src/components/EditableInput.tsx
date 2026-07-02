import React, { useState } from 'react';

interface EditableInputProps {
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
    onEdit: () => void;
    description?: string;
    placeholder?: string;
}

export default function EditableInput({ label, name, value, onChange, disabled, onEdit, description, placeholder }: EditableInputProps) {
    const [showTooltip, setShowTooltip] = useState(false);
    return (
        <div className="w-full">
            <div className="flex items-center mb-1">
                <label className="label m-0 p-0">{label}</label>
                {description && (
                    <div className="relative ml-1">
                        <span
                            className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-base-200 text-base-content text-xs cursor-pointer border border-base-300"
                            onMouseEnter={() => setShowTooltip(true)}
                            onMouseLeave={() => setShowTooltip(false)}
                            onClick={() => setShowTooltip((v) => !v)}
                            tabIndex={0}
                            onFocus={() => setShowTooltip(true)}
                            onBlur={() => setShowTooltip(false)}
                        >
                            ?
                        </span>
                        {showTooltip && (
                            <div
                                className="absolute left-0 top-6 w-64 max-w-xs bg-base-200 text-base-content text-xs rounded shadow p-2 whitespace-pre-line z-[9999]"
                                style={{ whiteSpace: 'pre-line', wordBreak: 'break-word', minWidth: '10rem' }}
                            >
                                {description}
                            </div>
                        )}
                    </div>
                )}
            </div>
            <div className="flex items-center">
                <input
                    className="input input-bordered w-full"
                    name={name}
                    value={value}
                    onChange={onChange}
                    required
                    disabled={disabled}
                    placeholder={placeholder}
                />
                <span onClick={onEdit} style={{ cursor: 'pointer' }}>
                    <button
                        type="button"
                        className="ml-2 btn btn-ghost btn-xs p-1"
                        tabIndex={-1}
                        aria-label="Edit"
                        style={{ verticalAlign: 'middle' }}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487a2.1 2.1 0 1 1 2.97 2.97L7.5 19.788l-4 1 1-4 14.362-14.3z" />
                        </svg>
                    </button>
                </span>
            </div>
        </div>
    );
}
