import { AlertTriangle, X } from "lucide-react";

interface ConfirmationModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm: () => void;
    onCancel: () => void;
}

function ConfirmationModal({
    isOpen,
    title,
    message,
    confirmLabel = "Delete",
    onConfirm,
    onCancel,
}: ConfirmationModalProps) {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-60 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onCancel();
                }
            }}
        >
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirmation-title"
                aria-describedby="confirmation-message"
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                {/* Header */}
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-danger">
                        <AlertTriangle size={24} />
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        aria-label="Close confirmation"
                        className="rounded-lg p-2 text-muted transition hover:bg-slate-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="mt-5">
                    <h2
                        id="confirmation-title"
                        className="text-lg font-bold text-foreground"
                    >
                        {title}
                    </h2>

                    <p
                        id="confirmation-message"
                        className="mt-2 text-sm leading-6 text-muted"
                    >
                        {message}
                    </p>
                </div>

                {/* Actions */}
                <div className="mt-7 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-lg bg-danger px-4 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
                    >
                        {confirmLabel}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmationModal;
