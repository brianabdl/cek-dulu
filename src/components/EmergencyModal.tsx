import { useEffect, useRef, useState } from 'react';
import { X, Copy, Check, ExternalLink, ShieldAlert } from 'lucide-react';
import { EMERGENCY_SECTIONS, OFFICIAL_CHANNELS } from '../data/content.ts';
import type { EmergencyTabId } from '../types.ts';

interface EmergencyModalProps {
  isOpen: boolean;
  activeTab: EmergencyTabId;
  onTabChange: (tab: EmergencyTabId) => void;
  onClose: () => void;
}

export function EmergencyModal({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
}: EmergencyModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentSection =
    EMERGENCY_SECTIONS.find((section) => section.id === activeTab) ?? EMERGENCY_SECTIONS[0];

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => {
        setCopiedValue((prev) => (prev === value ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard failure silently.
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#101828]/40"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="emergency-modal-title"
        className="flex h-full w-full max-w-[600px] flex-col bg-[#FFFFFF] border-l border-[#E4E7EC]"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E4E7EC] px-6 py-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <ShieldAlert className="h-6 w-6 shrink-0 text-[#B42318]" aria-hidden="true" />
            <h2
              id="emergency-modal-title"
              className="truncate text-[22px] font-bold tracking-[-0.015em] text-[#101828]"
            >
              Panduan Darurat
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup panduan darurat"
            className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] text-[#475467] transition-colors hover:bg-[#F2F4F7] hover:text-[#101828] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          <p className="text-[16px] text-[#475467]">
            Pilih kejadian yang paling dekat dengan situasi kamu sekarang.
          </p>

          {/* Situation tabs */}
          <div
            role="tablist"
            aria-label="Pilih situasi darurat"
            className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-3"
          >
            {EMERGENCY_SECTIONS.map((section) => {
              const selected = section.id === activeTab;
              return (
                <button
                  key={section.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onTabChange(section.id)}
                  className={`min-h-[48px] rounded-[12px] border px-3 py-2 text-[14px] font-semibold transition-colors cursor-pointer ${
                    selected
                      ? 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#E4E7EC] bg-[#FFFFFF] text-[#475467] hover:bg-[#F7F8FA] hover:text-[#101828]'
                  }`}
                >
                  {section.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Steps */}
          <div className="mt-6 rounded-[12px] border border-[#E4E7EC] bg-[#F7F8FA] p-5">
            <h3 className="text-[19px] font-bold text-[#101828]">{currentSection.heading}</h3>
            <p className="mt-1 text-[15px] text-[#475467]">{currentSection.intro}</p>

            <ol className="mt-4 space-y-3">
              {currentSection.steps.map((step, idx) => (
                <li
                  key={`${currentSection.id}-${idx}`}
                  className="flex items-start gap-3 text-[16px] leading-[1.5] text-[#101828]"
                >
                  <span
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] border border-[#D0D5DD] text-[13px] font-bold text-[#101828] tabular-nums"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Official Indonesian reporting channels */}
          <div className="mt-8">
            <h3 className="text-[19px] font-bold text-[#101828]">
              Jalur pelaporan resmi di Indonesia
            </h3>
            <p className="mt-1 text-[15px] text-[#475467]">
              Selalu periksa ulang alamat situs sebelum mengisi data karena penipu kadang meniru halaman resmi.
            </p>

            <div className="mt-4 space-y-4">
              {OFFICIAL_CHANNELS.map((channel) => (
                <div
                  key={channel.id}
                  className="rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-5"
                >
                  <h4 className="text-[17px] font-bold text-[#101828]">{channel.organization}</h4>
                  <p className="mt-1 text-[15px] text-[#475467]">{channel.purpose}</p>

                  <dl className="mt-3 divide-y divide-[#E4E7EC]">
                    {channel.details.map((detail) => (
                      <div
                        key={`${channel.id}-${detail.label}`}
                        className="flex flex-wrap items-center justify-between gap-2 py-2.5"
                      >
                        <div>
                          <dt className="text-[13px] text-[#475467]">{detail.label}</dt>
                          <dd className="text-[16px] font-semibold text-[#101828] tabular-nums">
                            {detail.href ? (
                              <a
                                href={detail.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[#1D4ED8] hover:underline"
                              >
                                <span>{detail.value}</span>
                                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                              </a>
                            ) : (
                              detail.value
                            )}
                          </dd>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleCopy(detail.value)}
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-[#D0D5DD] bg-[#FFFFFF] px-3 text-[14px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] cursor-pointer"
                          aria-label={`Salin ${detail.label}`}
                        >
                          {copiedValue === detail.value ? (
                            <>
                              <Check className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                              <span>Tersalin</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-4 w-4 text-[#475467]" aria-hidden="true" />
                              <span>Salin</span>
                            </>
                          )}
                        </button>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-[#E4E7EC] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[48px] w-full items-center justify-center rounded-[12px] bg-[#1D4ED8] px-6 text-[16px] font-semibold text-white transition-colors hover:bg-[#1E40AF] cursor-pointer"
          >
            Kembali ke Cek Dulu
          </button>
        </div>
      </div>
    </div>
  );
}
