import {
  ShieldAlert,
  AlertTriangle,
  Info,
  HelpCircle,
  Volume2,
  Square,
  Copy,
  Check,
  RotateCcw,
  LifeBuoy,
  Loader2,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import type { AnalysisResult, EmergencyTabId, RiskLevel } from '../types.ts';
import { RISK_VISUALS } from '../data/content.ts';

interface ResultPanelProps {
  status: 'idle' | 'loading' | 'error' | 'success';
  result: AnalysisResult | null;
  errorMessage: string | null;
  onRetry: () => void;
  onBack: () => void;
  onReset: () => void;
  onOpenEmergency: (tab: EmergencyTabId) => void;
  onToggleSpeak: () => void;
  speakState: 'idle' | 'loading' | 'playing';
  speakError: string | null;
  onCopyWarning: () => void;
  copiedWarning: boolean;
}

function RiskIcon({ level, color }: { level: RiskLevel; color: string }) {
  const iconProps = { className: 'h-7 w-7 shrink-0', strokeWidth: 2.1, style: { color } };
  switch (level) {
    case 'high':
      return <ShieldAlert {...iconProps} aria-hidden="true" />;
    case 'caution':
      return <AlertTriangle {...iconProps} aria-hidden="true" />;
    case 'low_signal':
      return <Info {...iconProps} aria-hidden="true" />;
    case 'unassessable':
      return <HelpCircle {...iconProps} aria-hidden="true" />;
  }
}

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="mt-14"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="how-it-works-heading"
          className="text-[22px] font-bold tracking-[-0.02em] text-[#101828]"
        >
          Cara kerja
        </h2>
        <p className="text-[15px] text-[#475467]">
          Tidak ada pemeriksaan otomatis yang menjamin pesan 100% aman.
        </p>
      </div>

      <ol className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        <li className="flex flex-col gap-2">
          <div className="flex items-baseline gap-3">
            <span
              className="text-[22px] font-bold leading-none text-[#1D4ED8] tabular-nums"
              aria-hidden="true"
            >
              1
            </span>
            <h3 className="text-[18px] font-semibold leading-[1.3] text-[#101828]">
              Masukkan screenshot atau teks
            </h3>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#475467]">
            Pilih gambar percakapan, tempel dengan Ctrl+V, atau salin teks pesan dan tautan ke kolom di atas.
          </p>
        </li>

        <li className="flex flex-col gap-2">
          <div className="flex items-baseline gap-3">
            <span
              className="text-[22px] font-bold leading-none text-[#1D4ED8] tabular-nums"
              aria-hidden="true"
            >
              2
            </span>
            <h3 className="text-[18px] font-semibold leading-[1.3] text-[#101828]">
              Baca bagian yang mencurigakan
            </h3>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#475467]">
            Pola penipuan dijelaskan lewat kutipan kata langsung dari pesan, tanpa pernah membuka tautan di dalamnya.
          </p>
        </li>

        <li className="flex flex-col gap-2">
          <div className="flex items-baseline gap-3">
            <span
              className="text-[22px] font-bold leading-none text-[#1D4ED8] tabular-nums"
              aria-hidden="true"
            >
              3
            </span>
            <h3 className="text-[18px] font-semibold leading-[1.3] text-[#101828]">
              Ambil langkah yang tepat
            </h3>
          </div>
          <p className="text-[16px] leading-[1.55] text-[#475467]">
            Dengarkan hasil lewat suara, salin peringatan untuk keluarga, atau buka panduan darurat jika sudah terlanjur klik.
          </p>
        </li>
      </ol>
    </section>
  );
}

export function ResultPanel({
  status,
  result,
  errorMessage,
  onRetry,
  onBack,
  onReset,
  onOpenEmergency,
  onToggleSpeak,
  speakState,
  speakError,
  onCopyWarning,
  copiedWarning,
}: ResultPanelProps) {
  if (status === 'idle') {
    return null;
  }

  if (status === 'loading') {
    return (
      <div className="mx-auto w-full max-w-[760px]">
        <div className="mb-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-2 text-[15px] font-semibold text-[#475467] transition-colors hover:text-[#101828] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Batalkan dan kembali</span>
          </button>
        </div>

        <section
          aria-live="polite"
          aria-busy="true"
          aria-label="Sedang memeriksa pesan"
          className="flex w-full flex-col overflow-hidden rounded-[12px] border border-[#E2E6EC] bg-[#FFFFFF]"
        >
        <div className="flex items-center gap-3 border-b border-[#E2E6EC] bg-[#F7F8FA] px-6 py-5 text-[17px] font-semibold text-[#1D4ED8] sm:px-8">
          <Loader2 className="h-5 w-5 animate-spin shrink-0" aria-hidden="true" />
          <span>Sedang memeriksa...</span>
        </div>

        <div className="space-y-6 p-6 sm:p-8 animate-pulse" aria-hidden="true">
          <div className="space-y-3">
            <div className="h-5 w-24 rounded-[4px] bg-[#E2E6EC]" />
            <div className="h-14 w-full rounded-[8px] bg-[#F2F4F7]" />
            <div className="h-14 w-full rounded-[8px] bg-[#F2F4F7]" />
          </div>
          <div className="space-y-3">
            <div className="h-5 w-32 rounded-[4px] bg-[#E2E6EC]" />
            <div className="h-5 w-3/4 rounded-[4px] bg-[#F2F4F7]" />
            <div className="h-5 w-2/3 rounded-[4px] bg-[#F2F4F7]" />
          </div>
          <div className="flex flex-wrap gap-3 border-t border-[#E2E6EC] pt-6">
            <div className="h-12 w-36 rounded-[10px] bg-[#F2F4F7]" />
            <div className="h-12 w-40 rounded-[10px] bg-[#F2F4F7]" />
            <div className="h-12 w-40 rounded-[10px] bg-[#F2F4F7]" />
          </div>
        </div>
      </section>
      </div>
    );
  }

  if (status === 'error' || !result) {
    return (
      <div className="mx-auto w-full max-w-[760px]">
        <div className="mb-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-2 text-[15px] font-semibold text-[#475467] transition-colors hover:text-[#101828] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Kembali</span>
          </button>
        </div>

        <section
          role="alert"
          aria-label="Pemeriksaan gagal"
          className="flex w-full flex-col items-start rounded-[12px] border border-[#F6C7C3] bg-[#FFFFFF] p-6 sm:p-8 animate-verdict"
        >
        <AlertTriangle
          className="mb-4 h-8 w-8 text-[#B42318]"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 className="text-[22px] font-bold tracking-[-0.015em] text-[#101828]">
          Pemeriksaan belum selesai
        </h2>
        <p className="mt-2 max-w-[60ch] text-[17px] leading-[1.55] text-[#475467]">
          {errorMessage || 'Periksa koneksi internet lalu tekan Coba Lagi.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] bg-[#1D4ED8] px-5 text-[16px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E40AF] cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Coba Lagi
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border border-[#CBD2DC] bg-[#FFFFFF] px-5 text-[16px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Cek Pesan Lain
          </button>
        </div>
      </section>
      </div>
    );
  }

  const visual = RISK_VISUALS[result.riskLevel];
  const emergencyTab = result.recommendedEmergencyTab;

  return (
    <div className="mx-auto w-full max-w-[760px]">
      <div className="mb-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-2 text-[15px] font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EEF4FF] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Kembali</span>
        </button>
      </div>

      <section
        aria-live="polite"
        aria-label={`Hasil pemeriksaan: ${result.riskLabel}`}
        className="flex w-full flex-col overflow-hidden rounded-[12px] border border-[#E2E6EC] bg-[#FFFFFF] animate-verdict"
      >
      {/* 1. Full-bleed verdict banner */}
      <div
        className="border-b px-6 py-6 sm:px-8"
        style={{
          backgroundColor: visual.bg,
          borderBottomColor: visual.border,
        }}
      >
        <div className="flex items-start gap-4">
          <div className="mt-0.5 shrink-0">
            <RiskIcon level={result.riskLevel} color={visual.color} />
          </div>
          <div className="min-w-0">
            <p
              className="text-[24px] font-bold leading-[1.2] tracking-[-0.02em]"
              style={{ color: visual.color }}
            >
              {result.riskLabel}
            </p>
            <p className="mt-2 max-w-[70ch] text-[18px] leading-[1.5] text-[#101828]">
              {result.verdict}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
        <div className="space-y-7">
          {/* 2. "Kenapa?" */}
          <div>
            <h2 className="text-[19px] font-bold tracking-[-0.01em] text-[#101828]">
              Kenapa?
            </h2>

            {result.redFlags.length > 0 ? (
              <ul className="mt-3 divide-y divide-[#E2E6EC] rounded-[10px] bg-[#F7F8FA] px-5">
                {result.redFlags.slice(0, 3).map((flag, idx) => (
                  <li key={`${idx}-${flag.quotedText.slice(0, 16)}`} className="py-4">
                    {flag.quotedText && (
                      <p className="mb-1 text-[16px] font-semibold leading-[1.45] text-[#101828] break-words">
                        “{flag.quotedText}”
                      </p>
                    )}
                    <p className="text-[16px] leading-[1.5] text-[#475467]">
                      {flag.explanation}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 rounded-[10px] bg-[#F7F8FA] px-5 py-4 text-[16px] leading-[1.55] text-[#475467]">
                {result.riskLevel === 'unassessable'
                  ? 'Isi pesan atau gambar belum cukup jelas untuk menunjukkan tanda yang bisa dinilai.'
                  : 'Tidak terlihat tanda penipuan yang menonjol dari pesan ini. Tetap periksa lewat jalur resmi bila ragu.'}
              </p>
            )}
          </div>

          {/* 3. "Lakukan ini" */}
          <div>
            <h2 className="text-[19px] font-bold tracking-[-0.01em] text-[#101828]">
              Lakukan ini
            </h2>
            <ol className="mt-3 space-y-3">
              {result.actions.map((action, idx) => (
                <li
                  key={`${idx}-${action.slice(0, 16)}`}
                  className="grid grid-cols-[1.5rem_1fr] gap-3 text-[17px] leading-[1.5] text-[#101828]"
                >
                  <span
                    className="font-bold text-[#1D4ED8] tabular-nums"
                    aria-hidden="true"
                  >
                    {idx + 1}.
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* 4. Action buttons */}
        <div className="mt-8 flex flex-wrap gap-3 border-t border-[#E2E6EC] pt-6">
          <button
            type="button"
            onClick={onToggleSpeak}
            disabled={speakState === 'loading'}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-[#CBD2DC] bg-[#FFFFFF] px-5 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] disabled:opacity-70 cursor-pointer"
          >
            {speakState === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
                <span>Memuat suara</span>
              </>
            ) : speakState === 'playing' ? (
              <>
                <Square className="h-4 w-4 shrink-0 text-[#B42318]" aria-hidden="true" />
                <span>Hentikan</span>
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>Dengarkan</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onCopyWarning}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-[#CBD2DC] bg-[#FFFFFF] px-5 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
          >
            {copiedWarning ? (
              <>
                <Check className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                <span>Salin Peringatan</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[10px] border border-[#CBD2DC] bg-[#FFFFFF] px-5 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Cek Pesan Lain</span>
          </button>
        </div>

        {speakError && (
          <p role="alert" className="mt-3 text-[15px] font-medium text-[#B42318]">
            {speakError}
          </p>
        )}
      </div>

      {/* 5. "Sudah terlanjur klik?" emergency band */}
      <div className="border-t border-[#F6C7C3] bg-[#FEF3F2]/60 px-6 py-3 sm:px-8">
        <button
          type="button"
          onClick={() => onOpenEmergency(emergencyTab)}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-[8px] text-[16px] font-semibold text-[#B42318] underline-offset-4 transition-colors hover:underline cursor-pointer"
        >
          <LifeBuoy className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Sudah terlanjur klik? Buka langkah darurat</span>
        </button>
      </div>
    </section>
    </div>
  );
}
