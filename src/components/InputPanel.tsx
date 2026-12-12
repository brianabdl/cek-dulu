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
      textAreaRef.current?.focus();
    }
  };

  return (
    <section
      aria-label="Masukkan pesan untuk diperiksa"
      className="mx-auto flex w-full max-w-[760px] flex-col rounded-[12px] border border-[#E2E6EC] bg-[#FFFFFF] p-6 sm:p-8"
    >
      {/* Centered editorial underline tabs */}
      <div
        role="tablist"
        aria-label="Pilih cara memeriksa pesan"
        className="mb-6 flex items-center justify-center gap-8 border-b border-[#E2E6EC]"
      >
        <button
          type="button"
          role="tab"
          id="tab-screenshot"
          aria-selected={mode === 'screenshot'}
          aria-controls="panel-screenshot"
          onClick={() => onModeChange('screenshot')}
          className={`relative min-h-[48px] pb-3 pt-1 text-[16px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            mode === 'screenshot'
              ? 'text-[#1D4ED8]'
              : 'text-[#475467] hover:text-[#101828]'
          }`}
        >
          Screenshot
          {mode === 'screenshot' && (
            <span
              className="absolute right-0 bottom-[-1px] left-0 h-[2px] bg-[#1D4ED8]"
              aria-hidden="true"
            />
          )}
        </button>

        <button
          type="button"
          role="tab"
          id="tab-text"
          aria-selected={mode === 'text'}
          aria-controls="panel-text"
          onClick={() => onModeChange('text')}
          className={`relative min-h-[48px] pb-3 pt-1 text-[16px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
            mode === 'text'
              ? 'text-[#1D4ED8]'
              : 'text-[#475467] hover:text-[#101828]'
          }`}
        >
          Teks/Link
          {mode === 'text' && (
            <span
              className="absolute right-0 bottom-[-1px] left-0 h-[2px] bg-[#1D4ED8]"
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      <div className="flex flex-col">
        {mode === 'screenshot' ? (
          <div
            role="tabpanel"
            id="panel-screenshot"
            aria-labelledby="tab-screenshot"
            className="flex flex-col"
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
                className={`flex min-h-[224px] flex-col items-center justify-center rounded-[10px] border border-dashed px-6 py-10 text-center transition-colors cursor-pointer ${
                  isDragging
                    ? 'border-[#1D4ED8] bg-[#EEF4FF]'
                    : 'border-[#CBD2DC] bg-[#F7F8FA] hover:border-[#1D4ED8] hover:bg-[#EEF4FF]/50'
                }`}
              >
                <ImageUp
                  className="mb-3.5 h-8 w-8 text-[#1D4ED8]"
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
                <p className="text-[19px] font-semibold leading-[1.35] text-[#101828]">
                  Tarik screenshot ke sini atau klik untuk memilih
                </p>
                <p className="mt-2 text-[16px] text-[#475467]">
                  Kamu juga bisa langsung tempel gambar dengan{' '}
                  <kbd className="rounded-[5px] border border-[#CBD2DC] bg-[#FFFFFF] px-1.5 py-0.5 font-sans text-[14px] font-semibold text-[#101828]">
                    Ctrl+V
                  </kbd>
                  , format PNG, JPG, atau WebP (maks. 5 MB)
                </p>
              </div>
            ) : (
              <div className="flex flex-col">
                <div className="flex min-h-[220px] items-center justify-center overflow-hidden rounded-[10px] bg-[#F7F8FA] p-3">
                  <img
                    src={imageInput.dataUrl}
                    alt={`Pratinjau screenshot ${imageInput.fileName}`}
                    className="max-h-[340px] w-auto max-w-full rounded-[6px] object-contain"
                  />
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E6EC] pt-3">
                  <p className="min-w-0 truncate text-[15px] text-[#475467]">
                    <span className="font-semibold text-[#101828]">{imageInput.fileName}</span>{' '}
                    <span className="tabular-nums">({formatFileSize(imageInput.sizeBytes)})</span>
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isLoading}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] border border-[#CBD2DC] bg-[#FFFFFF] px-4 text-[15px] font-semibold text-[#101828] whitespace-nowrap transition-colors hover:bg-[#F7F8FA] disabled:opacity-50 cursor-pointer"
                    >
                      <RefreshCw className="h-4 w-4" aria-hidden="true" />
                      Ganti
                    </button>
                    <button
                      type="button"
                      onClick={onClearImage}
                      disabled={isLoading}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-3 text-[15px] font-semibold text-[#B42318] whitespace-nowrap transition-colors hover:bg-[#FEF3F2] disabled:opacity-50 cursor-pointer"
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
            className="flex flex-col"
          >
            <label
              htmlFor="message-textarea"
              className="mb-2.5 text-[15px] font-semibold text-[#101828]"
            >
              Isi pesan atau tautan yang diragukan
            </label>
            <textarea
              ref={textAreaRef}
              id="message-textarea"
              value={textInput}
              onChange={(event) => {
                onTextChange(event.target.value.slice(0, MAX_TEXT_CHARS));
                if (validationError) onClearValidationError();
              }}
              placeholder="Tempel pesan WhatsApp, SMS, email, atau tautan di sini..."
              rows={5}
              className="min-h-[168px] max-h-[380px] w-full resize-y rounded-[10px] border border-[#CBD2DC] bg-[#F7F8FA] p-4 text-[17px] leading-[1.55] text-[#101828] placeholder:text-[#667085] transition-colors focus:border-[#1D4ED8] focus:bg-[#FFFFFF]"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePasteFromClipboard}
                  disabled={isLoading}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-[10px] px-3 text-[15px] font-semibold text-[#1D4ED8] whitespace-nowrap transition-colors hover:bg-[#EEF4FF] disabled:opacity-50 cursor-pointer"
                >
                  <ClipboardPaste className="h-4 w-4" aria-hidden="true" />
                  Tempel teks
                </button>
                {textInput.length > 0 && (
                  <button
                    type="button"
                    onClick={() => onTextChange('')}
                    disabled={isLoading}
                    className="inline-flex min-h-[48px] items-center gap-1.5 rounded-[10px] px-3 text-[15px] font-semibold text-[#475467] whitespace-nowrap transition-colors hover:bg-[#EEF1F5] hover:text-[#101828] disabled:opacity-50 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                    Bersihkan
                  </button>
                )}
              </div>
              <span className="text-[14px] text-[#475467] tabular-nums">
                {textInput.length.toLocaleString('id-ID')}/{MAX_TEXT_CHARS.toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        )}

        {validationError && (
          <p
            role="alert"
            className="mt-4 rounded-[10px] border border-[#F6C7C3] bg-[#FEF3F2] px-4 py-3 text-[15px] font-medium text-[#B42318]"
          >
            {validationError}
          </p>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-end">
          <button
            type="button"
            onClick={onSubmit}
            disabled={isSubmitDisabled}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-[10px] bg-[#1D4ED8] px-8 text-[17px] font-semibold text-white transition-colors hover:bg-[#1E40AF] active:scale-[0.99] disabled:cursor-not-allowed disabled:bg-[#E2E6EC] disabled:text-[#667085] disabled:active:scale-100 sm:w-auto sm:min-w-[220px] cursor-pointer"
          >
            <Search className="h-5 w-5" aria-hidden="true" />
            <span>{isLoading ? 'Sedang memeriksa...' : 'Cek Sekarang'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
