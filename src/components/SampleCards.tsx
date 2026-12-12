import { ArrowRight } from 'lucide-react';
import { SAMPLE_MESSAGES } from '../data/content.ts';
import type { SampleMessage } from '../types.ts';

interface SampleCardsProps {
  onSelectSample: (sample: SampleMessage) => void;
  disabled: boolean;
}

export function SampleCards({ onSelectSample, disabled }: SampleCardsProps) {
  return (
    <section aria-labelledby="sample-heading" className="mt-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="sample-heading" className="text-[22px] font-bold tracking-[-0.015em] text-[#101828]">
          Coba contoh
        </h2>
        <p className="text-[15px] text-[#475467]">
          Klik salah satu kartu untuk langsung melihat hasil pemeriksaan.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SAMPLE_MESSAGES.map((sample) => (
          <button
            key={sample.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectSample(sample)}
            className="group flex min-h-[120px] flex-col items-start justify-between rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#1D4ED8] hover:bg-[#EFF6FF]/40 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            <div>
              <p className="text-[14px] font-medium text-[#475467]">{sample.category}</p>
              <h3 className="mt-1 text-[18px] font-bold text-[#101828]">{sample.title}</h3>
              <p className="mt-1.5 text-[15px] leading-[1.45] text-[#475467]">{sample.preview}</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 text-[15px] font-semibold text-[#1D4ED8]">
              Cek contoh ini
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
