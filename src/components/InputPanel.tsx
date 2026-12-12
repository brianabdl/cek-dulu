import { useRef, useState } from 'react';
import type { ChangeEvent, DragEvent, RefObject } from 'react';
import { ImageUp, ClipboardPaste, Trash2, RefreshCw, Search, X } from 'lucide-react';
import type { ImageInput, InputMode } from '../types.ts';

interface InputPanelProps {
  mode: InputMode;
  onModeChange: (mode: InputMode) => void;
  imageInput: ImageInput | null;
  onSelectImageFile: (file: File) => void;
  onClearImage: () => void;
  textInput: string;
  onTextChange: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
  validationError: string | null;
  onClearValidationError: () => void;
  textAreaRef: RefObject<HTMLTextAreaElement | null>;
}

const MAX_TEXT_CHARS = 8000;

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function InputPanel({
  mode,
  onModeChange,
  imageInput,
  onSelectImageFile,
  onClearImage,
  textInput,
  onTextChange,
  onSubmit,
  isLoading,
  validationError,
  onClearValidationError,
  textAreaRef,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const hasValidInput =
    mode === 'screenshot' ? imageInput !== null : textInput.trim().length > 0;

  const isSubmitDisabled = !hasValidInput || isLoading;

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onSelectImageFile(file);
    }
    // Reset value so choosing the exact same file again still triggers onChange.
    event.target.value = '';
  };

  const handleDragEnter = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.currentTarget.contains(event.relatedTarget as Node | null)) return;
    setIsDragging(false);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      onSelectImageFile(file);
    }
  };

  const handlePasteFromClipboard = async () => {
    onClearValidationError();
    try {
      const clipboardText = await navigator.clipboard.readText();
      if (clipboardText.trim()) {
        onTextChange(clipboardText.slice(0, MAX_TEXT_CHARS));
      }
    } catch {
      // Browser may block clipboard read without permission; focus textarea so user can press Ctrl+V.
      textAreaRef.current?.focus();
    }
  };

  return (
    <section
      aria-label="Masukkan pesan untuk diperiksa"
      className="flex h-full flex-col rounded-[12px] border border-[#E4E7EC] bg-[#FFFFFF] p-6"
    >
      {/* Accessible mode tabs */}
      <div
        role="tablist"
        aria-label="Pilih cara memeriksa pesan"
        className="mb-6 grid grid-cols-2 gap-1 rounded-[12px] bg-[#F2F4F7] p-1"
      >
        <button
          type="button"
          role="tab"
          id="tab-screenshot"
          aria-selected={mode === 'screenshot'}
          aria-controls="panel-screenshot"
          onClick={() => onModeChange('screenshot')}
          className={`min-h-[48px] rounded-[8px] px-4 text-[16px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            mode === 'screenshot'
              ? 'bg-[#FFFFFF] text-[#101828] border border-[#E4E7EC]'
              : 'text-[#475467] hover:text-[#101828]'
          }`}
        >
          Screenshot
        </button>
        <button
          type="button"
          role="tab"
          id="tab-text"
          aria-selected={mode === 'text'}
          aria-controls="panel-text"
          onClick={() => onModeChange('text')}
          className={`min-h-[48px] rounded-[8px] px-4 text-[16px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            mode === 'text'
              ? 'bg-[#FFFFFF] text-[#101828] border border-[#E4E7EC]'
              : 'text-[#475467] hover:text-[#101828]'
          }`}
        >
          Teks/Link
        </button>
      </div>

      <div className="flex flex-1 flex-col">
        {mode === 'screenshot' ? (
          <div
            role="tabpanel"
            id="panel-screenshot"
            aria-labelledby="tab-screenshot"
            className="flex flex-1 flex-col"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleFileChange}
              className="sr-only"
              aria-label="Pilih file gambar screenshot"
            />

            {!imageInput ? (
              <div
                onDragEnter={handleDragEnter}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label="Unggah screenshot dengan tarik file, klik, atau tempel Ctrl+V"
                className={`flex flex-1 min-h-[280px] flex-col items-center justify-center rounded-[12px] border-2 border-dashed p-6 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]'
                    : 'border-[#D0D5DD] bg-[#F7F8FA] hover:border-[#1D4ED8] hover:bg-[#EFF6FF]/50'
                }`}
              >
                <div
                  className="mb-4 flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#FFFFFF] text-[#1D4ED8] border border-[#E4E7EC]"
                  aria-hidden="true"
                >
                  <ImageUp className="h-6 w-6" strokeWidth={2} />
                </div>
                <p className="text-[18px] font-semibold text-[#101828]">
                  Tarik screenshot ke sini atau klik untuk memilih
                </p>
                <p className="mt-2 text-[16px] text-[#475467]">
                  Kamu juga bisa langsung tempel gambar dengan{' '}
                  <kbd className="rounded-[6px] border border-[#D0D5DD] bg-[#FFFFFF] px-1.5 py-0.5 font-sans text-[14px] font-semibold text-[#101828]">
                    Ctrl+V
                  </kbd>
                </p>
                <p className="mt-4 text-[14px] text-[#475467]">
                  Format PNG, JPG, atau WebP · Maksimal 5 MB
                </p>
              </div>
            ) : (
              <div className="flex flex-1 flex-col">
                <div className="relative flex min-h-[240px] flex-1 items-center justify-center overflow-hidden rounded-[12px] border border-[#E4E7EC] bg-[#F7F8FA] p-2">
                  <img
                    src={imageInput.dataUrl}
                    alt={`Pratinjau screenshot ${imageInput.fileName}`}
                    className="max-h-[340px] w-auto max-w-full rounded-[8px] object-contain"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="min-w-0 truncate text-[15px] text-[#475467]">
                    <span className="font-semibold text-[#101828]">{imageInput.fileName}</span>{' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="tabular-nums">{formatFileSize(imageInput.sizeBytes)}</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Ganti
                    </button>
                    <button
                      type="button"
                      onClick={onClearImage}
                      disabled={isLoading}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#B42318] whitespace-nowrap transition-colors hover:bg-[#FEF3F2] disabled:opacity-50 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div
            role="tabpanel"
            id="panel-text"
            aria-labelledby="tab-text"
            className="flex flex-1 flex-col"
          >
            <label htmlFor="message-textarea" className="mb-2 text-[16px] font-semibold text-[#101828]">
              Tempel isi pesan atau tautan yang bikin ragu
            </label>
            <textarea
              ref={textAreaRef}
              id="message-textarea"
              value={textInput}
              onChange={(event) => {
                onTextChange(event.target.value.slice(0, MAX_TEXT_CHARS));
                if (validationError) onClearValidationError();
              }}
              placeholder="Contoh: Halo kak, ini foto paketnya silakan dibuka file LIHAT_FOTO_PAKET.apk..."
              rows={8}
              className="min-h-[220px] flex-1 resize-y rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] p-4 text-[17px] leading-[1.55] text-[#101828] placeholder:text-[#667085] transition-colors focus:border-[#1D4ED8]"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePasteFromClipboard}
                  disabled={isLoading}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[12px] border border-[#D0D5DD] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] disabled:opacity-50 cursor-pointer"
                >
                  <ClipboardPaste className="h-4 w-4" aria-hidden="true" />
                  Tempel teks
                </button>
                {textInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onTextChange('')}
                    disabled={isLoading}
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-[12px] px-3 text-[15px] font-semibold text-[#475467] whitespace-nowrap transition-colors hover:bg-[#F2F4F7] hover:text-[#101828] disabled:opacity-50 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Bersihkan
                  </button>
                )}
              </div>
              <span className="text-[14px] text-[#475467] tabular-nums">
                {textInput.length.toLocaleString('id-ID')} / {MAX_TEXT_CHARS.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        )}

        {validationError && (
          <p
            role="alert"
            className="mt-4 rounded-[12px] border border-[#FECDCA] bg-[#FEF3F2] px-4 py-3 text-[15px] font-medium text-[#B42318]"
          >
            {validationError}
          </p>
        )}

        <button
          type="button"
          onClick={onSubmit}
          disabled={isSubmitDisabled}
          className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[12px] bg-[#1D4ED8] px-6 text-[18px] font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:bg-[#E4E7EC] disabled:text-[#667085] cursor-pointer"
        >
          <Search className="h-5 w-5" aria-hidden="true" />
          <span>{isLoading ? 'Sedang memeriksa...' : 'Cek Sekarang'}</span>
        </button>
      </div>
    </section>
  );
}
