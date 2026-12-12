interface HeaderProps {
  onOpenEmergency: () => void;
  onResetHome: () => void;
}

export function Header({ onOpenEmergency, onResetHome }: HeaderProps) {
  return (
    <header className="w-full bg-[#F7F8FA]">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between gap-8 border-b border-[#E2E6EC] px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onResetHome}
          className="inline-flex min-h-[48px] shrink-0 items-center gap-2.5 rounded-[10px] text-[19px] font-bold tracking-[-0.025em] text-[#101828] whitespace-nowrap transition-opacity hover:opacity-80 cursor-pointer"
          aria-label="Cek Dulu, kembali ke awal"
        >
          <img
            src="/assets/aistudio/cek-dulu-icon_19a238dc.png"
            alt=""
            width={34}
            height={34}
            referrerPolicy="no-referrer"
            className="h-[34px] w-[34px] shrink-0 rounded-[8px] object-contain"
          />
          <span>Cek Dulu</span>
        </button>

        <button
          type="button"
          onClick={onOpenEmergency}
          className="inline-flex min-h-[48px] shrink-0 items-center rounded-[10px] px-1 text-[16px] font-semibold text-[#1D4ED8] whitespace-nowrap underline-offset-4 transition-colors hover:text-[#1E40AF] hover:underline cursor-pointer"
        >
          Panduan Darurat
        </button>
      </div>
    </header>
  );
}
