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
} from 'lucide-react';
import type { AnalysisResult, EmergencyTabId, RiskLevel } from '../types.ts';
import { RISK_VISUALS } from '../data/content.ts';

interface ResultPanelProps {
  status: 'idle' | 'loading' | 'error' | 'success';
  result: AnalysisResult | null;
  errorMessage: string | null;
  onRetry: () => void;
  onReset: () => void;
  onOpenEmergency: (tab: EmergencyTabId) => void;
  onToggleSpeak: () => void;
  speakState: 'idle' | 'loading' | 'playing';
  speakError: string | null;
  onCopyWarning: () => void;
  copiedWarning: boolean;
}

function RiskIcon({ level, color }: { level: RiskLevel; color: string }) {
  const iconProps = { className: 'h-7 w-7 shrink-0', strokeWidth: 2.2, style: { color } };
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

export function ResultPanel({
  status,
  result,
  errorMessage,
  onRetry,
  onReset,
  onOpenEmergency,
  onToggleSpeak,
  speakState,
  speakError,
  onCopyWarning,
  copiedWarning,
}: ResultPanelProps) {
  if (status === 'idle') {
    return (
      <section
        aria-label="Cara kerja Cek Dulu"
        className="flex h-full flex-col justify-between rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-6"
      >
        <div>
          <h2 className="text-[22px] font-bold tracking-[-0.015em] text-[#101828]">
            Hasil pemeriksaan akan muncul di sini
          </h2>
          <p className="mt-2 text-[17px] text-[#475467]">
            Tiga langkah sederhana sebelum kamu membalas atau menekan tautan.
          </p>

          <ol className="mt-8 space-y-6">
            <li className="flex items-start gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF6FF] text-[16px] font-bold text-[#1D4ED8] tabular-nums"
                aria-hidden="true"
              >
                1
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-[#101828]">
                  Masukkan screenshot atau teks
                </h3>
                <p className="mt-1 text-[16px] text-[#475467]">
                  Unggah gambar percakapan, tempel dengan Ctrl+V, atau salin teks pesan dan tautan ke kolom kiri.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF6FF] text-[16px] font-bold text-[#1D4ED8] tabular-nums"
                aria-hidden="true"
              >
                2
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-[#101828]">
                  Lihat tanda-tanda yang perlu diwaspadai
                </h3>
                <p className="mt-1 text-[16px] text-[#475467]">
                  Cek Dulu menyoroti kata atau pola yang sering dipakai penipu tanpa membuka tautan di dalamnya.
                </p>
              </div>
            </li>

            <li className="flex items-start gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[#EFF6FF] text-[16px] font-bold text-[#1D4ED8] tabular-nums"
                aria-hidden="true"
              >
                3
              </span>
              <div>
                <h3 className="text-[18px] font-semibold text-[#101828]">
                  Ikuti langkah yang tenang dan jelas
                </h3>
                <p className="mt-1 text-[16px] text-[#475467]">
                  Dengarkan hasilnya lewat suara, salin peringatan untuk keluarga, atau buka panduan jika sudah terlanjur klik.
                </p>
              </div>
            </li>
          </ol>
        </div>

        <div className="mt-8 border-t border-[#E4E7EC] pt-5">
          <p className="text-[15px] text-[#475467]">
            Ingat: tidak ada pemeriksaan yang bisa menjamin sebuah pesan 100% aman. Jika ragu, selalu cek lewat aplikasi atau nomor resmi.
          </p>
        </div>
      </section>
    );
  }

  if (status === 'loading') {
    return (
      <section
        aria-live="polite"
        aria-busy="true"
        aria-label="Sedang memeriksa pesan"
        className="flex h-full flex-col rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-6"
      >
        <div className="mb-6 flex items-center gap-3 text-[18px] font-semibold text-[#1D4ED8]">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
          <span>Sedang memeriksa...</span>
        </div>

        <div className="space-y-6 animate-pulse" aria-hidden="true">
          <div className="h-[96px] w-full rounded-[12px] bg-[#F2F4F7]" />
          <div className="space-y-3">
            <div className="h-5 w-28 rounded-[6px] bg-[#E4E7EC]" />
            <div className="h-16 w-full rounded-[12px] bg-[#F2F4F7]" />
            <div className="h-16 w-full rounded-[12px] bg-[#F2F4F7]" />
          </div>
          <div className="space-y-3">
            <div className="h-5 w-36 rounded-[6px] bg-[#E4E7EC]" />
            <div className="h-5 w-11/12 rounded-[6px] bg-[#F2F4F7]" />
            <div className="h-5 w-4/5 rounded-[6px] bg-[#F2F4F7]" />
            <div className="h-5 w-5/6 rounded-[6px] bg-[#F2F4F7]" />
          </div>
          <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-3">
            <div className="h-12 rounded-[12px] bg-[#F2F4F7]" />
            <div className="h-12 rounded-[12px] bg-[#F2F4F7]" />
            <div className="h-12 rounded-[12px] bg-[#F2F4F7]" />
          </div>
        </div>
      </section>
    );
  }

  if (status === 'error' || !result) {
    return (
      <section
        role="alert"
        aria-label="Pemeriksaan gagal"
        className="flex h-full flex-col items-start justify-center rounded-[12px] border border-[#FECDCA] bg-[#FFFFFF] p-6"
      >
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FEF3F2] text-[#B42318]"
          aria-hidden="true"
        >
          <AlertTriangle className="h-6 w-6" strokeWidth={2.2} />
        </div>
        <h2 className="text-[22px] font-bold text-[#101828]">
          Pemeriksaan belum berhasil
        </h2>
        <p className="mt-2 text-[17px] leading-[1.55] text-[#475467]">
          {errorMessage || 'Maaf, terjadi kendala saat memeriksa pesan ini. Silakan coba lagi.'}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] bg-[#1D4ED8] px-5 text-[16px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E40AF] cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Coba Lagi
          </button>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-5 text-[16px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Cek Pesan Lain
          </button>
        </div>
      </section>
    );
  }

  const visual = RISK_VISUALS[result.riskLevel];
  const emergencyTab = result.recommendedEmergencyTab;

  return (
    <section
      aria-live="polite"
      aria-label={`Hasil pemeriksaan: ${result.riskLabel}`}
      className="flex h-full flex-col rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-6"
    >
      {/* 1. Large banner: icon + risk level + one-sentence verdict */}
      <div
        className="rounded-[12px] border p-5"
        style={{
          backgroundColor: visual.bg,
          borderColor: visual.border,
        }}
      >
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 shrink-0">
            <RiskIcon level={result.riskLevel} color={visual.color} />
          </div>
          <div className="min-w-0">
            <p
              className="text-[22px] font-bold leading-[1.25] tracking-[-0.015em]"
              style={{ color: visual.color }}
            >
              {result.riskLabel}
            </p>
            <p className="mt-1.5 text-[17px] leading-[1.5] text-[#101828]">
              {result.verdict}
            </p>
          </div>
        </div>
      </div>

      {/* 2. "Kenapa?": up to 3 red flags, quoting suspicious words (empty allowed for low_signal) */}
      <div className="mt-6">
        <h2 className="text-[19px] font-bold text-[#101828]">Kenapa?</h2>

        {result.redFlags.length > 0 ? (
          <ul className="mt-3 space-y-3">
            {result.redFlags.slice(0, 3).map((flag, idx) => (
              <li
                key={`${idx}-${flag.quotedText.slice(0, 16)}`}
                className="rounded-[12px] border border-[#E4E7EC] bg-[#F7F8FA] p-4"
              >
                {flag.quotedText && (
                  <p className="mb-1.5 text-[15px] font-semibold text-[#101828] break-words">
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
          <p className="mt-2 rounded-[12px] border border-[#E4E7EC] bg-[#F7F8FA] p-4 text-[16px] leading-[1.5] text-[#475467]">
            {result.riskLevel === 'unassessable'
              ? 'Isi pesan atau gambar belum cukup jelas untuk menunjukkan tanda-tanda yang bisa dinilai.'
              : 'Tidak terlihat tanda penipuan yang menonjol dari pesan ini. Meski begitu, tetap hati-hati dan pastikan lewat jalur resmi bila ragu.'}
          </p>
        )}
      </div>

      {/* 3. "Lakukan ini": numbered actions */}
      <div className="mt-6">
        <h2 className="text-[19px] font-bold text-[#101828]">Lakukan ini</h2>
        <ol className="mt-3 space-y-2.5">
          {result.actions.map((action, idx) => (
            <li key={`${idx}-${action.slice(0, 16)}`} className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#101828]">
              <span
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F2F4F7] text-[13px] font-bold text-[#475467] tabular-nums"
                aria-hidden="true"
              >
                {idx + 1}
              </span>
              <span>{action}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* 4. Action buttons: "Dengarkan", "Salin Peringatan", "Cek Pesan Lain" */}
      <div className="mt-6 grid grid-cols-1 gap-3 border-t border-[#E4E7EC] pt-6 sm:grid-cols-3">
        <button
          type="button"
          onClick={onToggleSpeak}
          disabled={speakState === 'loading'}
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] disabled:opacity-70 cursor-pointer"
        >
          {speakState === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />
              <span>Memuat...</span>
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
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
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
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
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

      {/* 5. "Sudah terlanjur klik?" opens emergency steps */}
      <div className="mt-5 flex items-center justify-between border-t border-[#E4E7EC] pt-4">
        <button
          type="button"
          onClick={() => onOpenEmergency(emergencyTab)}
          className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] px-1 text-[16px] font-semibold text-[#B42318] underline-offset-4 transition-colors hover:underline cursor-pointer"
        >
          <LifeBuoy className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Sudah terlanjur klik? Buka langkah darurat</span>
        </button>
      </div>
    </section>
  );
}
