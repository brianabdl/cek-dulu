import { ShieldCheck } from 'lucide-react';

interface HeaderProps {
  onOpenEmergency: () => void;
  onResetHome: () => void;
}

export function Header({ onOpenEmergency, onResetHome }: HeaderProps) {
  return (
    <header className="w-full border-b border-[#E4E7EC] bg-[#FFFFFF]">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-[12px] text-[20px] font-bold tracking-[-0.02em] text-[#101828] whitespace-nowrap transition-opacity hover:opacity-80 cursor-pointer"
          aria-label="Cek Dulu, kembali ke awal"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#1D4ED8] text-white"
            aria-hidden="true"
          >
            <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span>Cek Dulu</span>
        </button>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="inline-flex min-h-[48px] shrink-0 items-center rounded-[12px] px-2 text-[16px] font-semibold text-[#1D4ED8] whitespace-nowrap underline-offset-4 transition-colors hover:text-[#1E40AF] hover:underline cursor-pointer"
        >
          Panduan Darurat
        </button>
      </div>
    </header>
  );
}
