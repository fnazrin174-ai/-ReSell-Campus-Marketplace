import { Info } from 'lucide-react';

export default function DemoBanner({ compact = false, className = '' }) {
  if (compact) {
    return (
      <div
        className={`flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50/80 px-3.5 py-2.5 text-xs text-amber-900 ${className}`}
      >
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
        <p className="leading-relaxed">
          <span className="font-semibold">Demo Mode (Frontend Only):</span> Authentication and
          listings are saved locally in your browser&apos;s LocalStorage and are not production-secure.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`border-b border-amber-200/80 bg-amber-50 text-amber-900 ${className}`}
      role="note"
    >
      <div className="container-app flex items-center justify-center gap-2 py-2 text-center text-xs font-medium">
        <Info className="h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
        <span>
          <strong>Stage 1 Frontend Demo:</strong> Uses sample data &amp; browser LocalStorage.
          Authentication is for demonstration only — not production-secure.
        </span>
      </div>
    </div>
  );
}
