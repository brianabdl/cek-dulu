import { useCallback, useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { Header } from './components/Header.tsx';
import { InputPanel } from './components/InputPanel.tsx';
import { ResultPanel, HowItWorks } from './components/ResultPanel.tsx';
import { SampleCards } from './components/SampleCards.tsx';
import { EmergencyModal } from './components/EmergencyModal.tsx';
import { DecemberSnow } from './components/DecemberSnow.tsx';
import type {
  AnalysisResult,
  EmergencyTabId,
  ImageInput,
  InputMode,
  SampleMessage,
  SpeakSummaryPayload,
} from './types.ts';

const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

type AnalyzePayload =
  | { mode: 'text'; text: string }
  | { mode: 'image'; mimeType: ImageInput['mimeType']; data: string };

export default function App() {
  const [inputMode, setInputMode] = useState<InputMode>('screenshot');
  const [imageInput, setImageInput] = useState<ImageInput | null>(null);
  const [textInput, setTextInput] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const [status, setStatus] = useState<'idle' | 'loading' | 'error' | 'success'>('idle');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastPayload, setLastPayload] = useState<AnalyzePayload | null>(null);

  const [speakState, setSpeakState] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [speakError, setSpeakError] = useState<string | null>(null);
  const [copiedWarning, setCopiedWarning] = useState(false);

  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [emergencyTab, setEmergencyTab] = useState<EmergencyTabId>('link_data');

  const workspaceRef = useRef<HTMLDivElement | null>(null);
  const textAreaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const speakAbortRef = useRef<AbortController | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cachedAudioUrlRef = useRef<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const stopAndClearAudio = useCallback((clearCache: boolean) => {
    speakAbortRef.current?.abort();
    speakAbortRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current = null;
    }
    if (clearCache && cachedAudioUrlRef.current) {
      URL.revokeObjectURL(cachedAudioUrlRef.current);
      cachedAudioUrlRef.current = null;
    }
    setSpeakState('idle');
    setSpeakError(null);
  }, []);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
      stopAndClearAudio(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, [stopAndClearAudio]);

  const handleSelectImageFile = useCallback((file: File) => {
    setValidationError(null);

    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      setValidationError('Format gambar belum didukung. Pilih file PNG, JPG, atau WebP.');
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setValidationError('Ukuran gambar terlalu besar. Maksimal 5 MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = dataUrl.indexOf(',');
      if (commaIndex === -1) {
        setValidationError('Gambar gagal dibaca. Coba pilih gambar lain.');
        return;
      }
      const base64Data = dataUrl.slice(commaIndex + 1);
      setInputMode('screenshot');
      setImageInput({
        mimeType: file.type as ImageInput['mimeType'],
        dataUrl,
        base64Data,
        fileName: file.name || 'screenshot.png',
        sizeBytes: file.size,
      });
    };
    reader.onerror = () => {
      setValidationError('Gambar gagal dibaca. Coba pilih gambar lain.');
    };
    reader.readAsDataURL(file);
  }, []);

  // Global Ctrl+V / Cmd+V support for pasting screenshots anywhere on the page.
  useEffect(() => {
    const handleGlobalPaste = (event: ClipboardEvent) => {
      if (emergencyOpen) return;
      const items = event.clipboardData?.items;
      if (!items) return;

      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const pastedFile = item.getAsFile();
          if (pastedFile) {
            event.preventDefault();
            handleSelectImageFile(pastedFile);
            return;
          }
        }
      }
    };

    window.addEventListener('paste', handleGlobalPaste);
    return () => window.removeEventListener('paste', handleGlobalPaste);
  }, [emergencyOpen, handleSelectImageFile]);

  const runAnalysis = useCallback(
    async (payload: AnalyzePayload) => {
      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      stopAndClearAudio(true);
      setCopiedWarning(false);
      setValidationError(null);
      setErrorMessage(null);
      setLastPayload(payload);
      setStatus('loading');

      try {
        const response = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });

        const data = (await response.json().catch(() => null)) as
          | (AnalysisResult & { error?: string })
          | { error?: string }
          | null;

        if (!response.ok) {
          setStatus('error');
          setErrorMessage(
            (data && 'error' in data && data.error) ||
              'Pemeriksaan belum selesai. Tekan Coba Lagi untuk mengulangi.'
          );
          return;
        }

        if (!data || !('riskLevel' in data)) {
          setStatus('error');
          setErrorMessage('Hasil pemeriksaan belum lengkap. Tekan Coba Lagi untuk mengulangi.');
          return;
        }

        setResult(data);
        setStatus('success');
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return;
        }
        setStatus('error');
        setErrorMessage(
          'Tidak bisa terhubung ke server. Periksa koneksi internet lalu tekan Coba Lagi.'
        );
      }
    },
    [stopAndClearAudio]
  );

  const handleSubmit = () => {
    if (inputMode === 'screenshot') {
      if (!imageInput) {
        setValidationError('Pilih atau tempel screenshot terlebih dahulu.');
        return;
      }
      void runAnalysis({
        mode: 'image',
        mimeType: imageInput.mimeType,
        data: imageInput.base64Data,
      });
    } else {
      const trimmed = textInput.trim();
      if (!trimmed) {
        setValidationError('Tempelkan isi pesan atau tautan terlebih dahulu.');
        return;
      }
      void runAnalysis({
        mode: 'text',
        text: trimmed,
      });
    }
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleSelectSample = (sample: SampleMessage) => {
    setInputMode('text');
    setTextInput(sample.message);
    setValidationError(null);

    void runAnalysis({
      mode: 'text',
      text: sample.message,
    });
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleRetry = () => {
    if (lastPayload) {
      void runAnalysis(lastPayload);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    abortControllerRef.current?.abort();
    stopAndClearAudio(true);
    setResult(null);
    setErrorMessage(null);
    setCopiedWarning(false);
    setStatus('idle');
    window.requestAnimationFrame(() => {
      workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const handleReset = () => {
    abortControllerRef.current?.abort();
    stopAndClearAudio(true);
    setImageInput(null);
    setTextInput('');
    setValidationError(null);
    setResult(null);
    setErrorMessage(null);
    setLastPayload(null);
    setCopiedWarning(false);
    setStatus('idle');
    workspaceRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleToggleSpeak = async () => {
    if (!result) return;

    if (speakState === 'playing') {
      stopAndClearAudio(false);
      return;
    }

    setSpeakError(null);

    // Play cached audio URL from memory for the active result if available.
    if (cachedAudioUrlRef.current) {
      const audio = new Audio(cachedAudioUrlRef.current);
      audioRef.current = audio;
      audio.onended = () => setSpeakState('idle');
      audio.onerror = () => {
        setSpeakState('idle');
        setSpeakError('Suara gagal diputar. Silakan coba lagi.');
      };
      setSpeakState('playing');
      try {
        await audio.play();
      } catch {
        setSpeakState('idle');
        setSpeakError('Suara belum bisa diputar otomatis oleh browser. Tekan Dengarkan lagi.');
      }
      return;
    }

    setSpeakState('loading');
    speakAbortRef.current?.abort();
    const speakController = new AbortController();
    speakAbortRef.current = speakController;

    const payload: SpeakSummaryPayload = {
      riskLevel: result.riskLevel,
      riskLabel: result.riskLabel,
      verdict: result.verdict,
      redFlagReasons: result.redFlags.slice(0, 3).map((flag) => flag.explanation),
    };

    try {
      const response = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: speakController.signal,
      });

      const data = (await response.json().catch(() => null)) as {
        audioBase64?: string;
        mimeType?: string;
        error?: string;
      } | null;

      if (speakController.signal.aborted) {
        return;
      }

      if (!response.ok || !data?.audioBase64) {
        setSpeakState('idle');
        setSpeakError(data?.error || 'Suara gagal dibuat saat ini. Silakan coba lagi.');
        return;
      }

      const binaryStr = atob(data.audioBase64);
      const bytes = new Uint8Array(binaryStr.length);
      for (let i = 0; i < binaryStr.length; i += 1) {
        bytes[i] = binaryStr.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: data.mimeType || 'audio/wav' });
      const objectUrl = URL.createObjectURL(blob);
      cachedAudioUrlRef.current = objectUrl;

      const audio = new Audio(objectUrl);
      audioRef.current = audio;
      audio.onended = () => setSpeakState('idle');
      audio.onerror = () => {
        setSpeakState('idle');
        setSpeakError('Suara gagal diputar. Silakan coba lagi.');
      };

      setSpeakState('playing');
      await audio.play();
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setSpeakState('idle');
      setSpeakError('Tidak bisa memutar suara saat ini. Silakan coba lagi.');
    }
  };

  const handleCopyWarning = async () => {
    if (!result) return;
    const textToCopy = [
      `Hati-hati — hasil cek dari Cek Dulu: ${result.riskLabel}`,
      result.shareSummary,
      result.actions[0] ? `Saran: ${result.actions[0]}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedWarning(true);
      if (copyTimerRef.current) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedWarning(false);
      }, 2200);
    } catch {
      setSpeakError('Gagal menyalin teks. Coba pilih teks lalu salin secara manual.');
    }
  };

  const handleOpenEmergency = (tab: EmergencyTabId) => {
    setEmergencyTab(tab);
    setEmergencyOpen(true);
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F7F8FA] text-[#101828]">
      <DecemberSnow visible={status === 'idle'} />

      <div className="relative z-10 flex min-h-screen flex-1 flex-col">
        <Header
          onOpenEmergency={() => handleOpenEmergency('link_data')}
          onResetHome={handleReset}
        />

      <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        {/* Headline */}
        <section className="mx-auto mb-10 max-w-[760px] text-center">
          <h1 className="text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[#101828] sm:text-[40px] [text-wrap:balance]">
            Ragu sama pesan itu? Cek dulu.
          </h1>
          <p className="mx-auto mt-3 max-w-[54ch] text-[18px] leading-[1.55] text-[#475467]">
            Kirim screenshot, teks, atau tautan yang bikin ragu sebelum kamu mengklik atau membalas.
          </p>
        </section>

        {/* Single card slot: InputPanel is replaced in-place while checking or showing result */}
        <div ref={workspaceRef} className="scroll-mt-6">
          {status === 'idle' ? (
            <InputPanel
              mode={inputMode}
              onModeChange={(nextMode) => {
                setInputMode(nextMode);
                setValidationError(null);
              }}
              imageInput={imageInput}
              onSelectImageFile={handleSelectImageFile}
              onClearImage={() => {
                setImageInput(null);
                setValidationError(null);
              }}
              textInput={textInput}
              onTextChange={setTextInput}
              onSubmit={handleSubmit}
              isLoading={false}
              validationError={validationError}
              onClearValidationError={() => setValidationError(null)}
              textAreaRef={textAreaRef}
            />
          ) : (
            <ResultPanel
              status={status}
              result={result}
              errorMessage={errorMessage}
              onRetry={handleRetry}
              onBack={handleBack}
              onReset={handleReset}
              onOpenEmergency={handleOpenEmergency}
              onToggleSpeak={() => {
                void handleToggleSpeak();
              }}
              speakState={speakState}
              speakError={speakError}
              onCopyWarning={() => {
                void handleCopyWarning();
              }}
              copiedWarning={copiedWarning}
            />
          )}
        </div>

        {/* Sample examples above Cara kerja */}
        <SampleCards
          onSelectSample={handleSelectSample}
          disabled={status === 'loading'}
        />

        {/* Horizontal 3-column Cara kerja below Coba contoh */}
        <HowItWorks />
      </main>

      {/* Open privacy disclosure footer */}
      <footer className="mt-auto w-full bg-[#F7F8FA]">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-4 border-t border-[#E2E6EC] px-4 py-6 sm:px-6 lg:px-8">
          <p className="inline-flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#475467]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#475467]" aria-hidden="true" />
            <span>
              Pesan diproses oleh Google Gemini untuk diperiksa dan tidak disimpan oleh Cek Dulu.
            </span>
          </p>
          <p className="text-[14px] text-[#475467]">
            Jangan pernah bagikan PIN atau OTP kepada siapa pun.
          </p>
        </div>
      </footer>
      </div>

      <EmergencyModal
        isOpen={emergencyOpen}
        activeTab={emergencyTab}
        onTabChange={setEmergencyTab}
        onClose={() => setEmergencyOpen(false)}
      />
    </div>
  );
}
