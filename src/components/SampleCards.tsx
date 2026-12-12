import { SAMPLE_MESSAGES } from '../data/content.ts';
import type { SampleMessage } from '../types.ts';

interface SampleCardsProps {
  onSelectSample: (sample: SampleMessage) => void;
  disabled: boolean;
}

export function SampleCards({ onSelectSample, disabled }: SampleCardsProps) {
  return (
    <section
      aria-labelledby="sample-heading"
      className="mt-12"
    >
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="sample-heading"
          className="text-[22px] font-bold tracking-[-0.02em] text-[#101828]"
        >
          Coba contoh
        </h2>
        <p className="text-[15px] text-[#475467]">
          Pilih salah satu contoh untuk langsung diperiksa.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
        {SAMPLE_MESSAGES.map((sample) => (
          <button
            key={sample.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectSample(sample)}
            className="group flex flex-col items-start justify-between border-b border-[#CBD2DC] pb-5 text-left transition-colors hover:border-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <div>
              <h3 className="text-[19px] font-bold tracking-[-0.01em] text-[#101828] transition-colors group-hover:text-[#1D4ED8]">
                {sample.title}
              </h3>
              <p className="mt-2 text-[16px] leading-[1.5] text-[#475467]">
                {sample.preview}
              </p>
            </div>
            <span className="mt-4 min-h-[32px] inline-flex items-center text-[15px] font-semibold text-[#1D4ED8] underline-offset-4 group-hover:underline">
              Periksa contoh
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
