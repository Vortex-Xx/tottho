'use client';

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="w-full text-center rounded-md border border-black bg-white hover:bg-neutral-50 text-black py-2.5 text-xs font-mono font-bold transition-colors shadow-sm select-none cursor-pointer"
    >
      Print Guide
    </button>
  );
}
