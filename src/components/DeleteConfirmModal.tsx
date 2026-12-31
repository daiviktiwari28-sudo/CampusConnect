import { useEffect } from 'react';
import { Loader2, Trash2 } from 'lucide-react';

export interface DeleteTarget {
  id: string;
  title: string;
  kind: 'item' | 'request';
}

interface DeleteConfirmModalProps {
  target: DeleteTarget | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: (target: DeleteTarget) => Promise<void>;
}

export function DeleteConfirmModal({
  target,
  deleting,
  onCancel,
  onConfirm,
}: DeleteConfirmModalProps) {
  useEffect(() => {
    if (!target) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !deleting) {
        onCancel();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [target, deleting, onCancel]);

  if (!target) return null;

  const isRequest = target.kind === 'request';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 cc-modal-backdrop"
      onClick={() => {
        if (!deleting) onCancel();
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-confirm-title"
        aria-describedby="delete-confirm-desc"
        className="w-full max-w-md cc-modal-panel border rounded-2xl p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/80 text-rose-600 shadow-xs flex items-center justify-center shrink-0">
            <Trash2 className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h2
              id="delete-confirm-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              {isRequest ? 'Delete this campus request?' : 'Delete this shared item?'}
            </h2>
            <p id="delete-confirm-desc" className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {isRequest ? (
                <>
                  This will permanently remove the request{' '}
                  <span className="font-semibold text-slate-900">“{target.title}”</span> from
                  CampusConnect.
                </>
              ) : (
                <>
                  This will permanently remove{' '}
                  <span className="font-semibold text-slate-900">“{target.title}”</span> from
                  CampusConnect.
                </>
              )}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={deleting}
            className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200/90 bg-white text-sm font-medium text-slate-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:bg-slate-50 hover:border-slate-300 hover:text-slate-900 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 transition-all duration-150 cursor-pointer disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void onConfirm(target)}
            disabled={deleting}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-gradient-to-b from-rose-600 to-rose-700 text-white text-sm font-medium shadow-[0_1px_2px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.14)] hover:from-rose-500 hover:to-rose-600 hover:shadow-[0_4px_12px_-2px_rgba(225,29,72,0.38)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 focus-visible:ring-offset-2 transition-all duration-150 inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {deleting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Removing...</span>
              </>
            ) : (
              <span>{isRequest ? 'Remove request' : 'Delete item'}</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
