"use client";

import { FieldError } from "./FieldError";
import { Upload, X } from "lucide-react";
import { CTA } from "@/components/shared/CTA";
import { useCallback, useRef, useState } from "react";
import type { FileUploadProps } from "@/types/form/file-upload.types";

export function FileUpload({
  label,
  required,
  error,
  value,
  onChange,
  disabled,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File | undefined) => {
      onChange(file);
    },
    [onChange]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    handleFile(file);
    // Reset input so the same file can be re-selected after removal
    e.target.value = "";
  };

  return (
    <div className="flex flex-col gap-2 lg:col-span-2">
      <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
        {label}
        {required && (
          <span className="text-ac-orange ml-1" aria-hidden>
            *
          </span>
        )}
      </label>

      {value ? (
        <div className="border-light-gray flex items-center justify-between gap-4 border bg-white px-5 py-4">
          <span className="universal-body-m text-deep-blue truncate">
            {value.name}
          </span>
          <button
            type="button"
            onClick={() => handleFile(undefined)}
            disabled={disabled}
            className="text-ac-gray hover:text-dark-orange shrink-0 transition-colors disabled:pointer-events-none disabled:opacity-40"
            aria-label={`Remove ${label}`}
          >
            <X className="size-5" />
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={disabled ? -1 : 0}
          onDrop={disabled ? undefined : handleDrop}
          onDragOver={disabled ? undefined : handleDragOver}
          onDragLeave={disabled ? undefined : handleDragLeave}
          onClick={disabled ? undefined : () => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (!disabled && (e.key === "Enter" || e.key === " "))
              inputRef.current?.click();
          }}
          aria-disabled={disabled}
          className={[
            "focus-visible:ring-ayala-blue flex flex-col items-center justify-center gap-4 border border-dashed bg-white px-6 py-10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
            !disabled && isDragging
              ? "border-ayala-blue bg-light-blue"
              : "border-light-gray hover:border-deep-blue",
            error ? "border-dark-orange" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Upload className="text-ayala-blue size-8" strokeWidth={1.5} />
          <div className="flex flex-col items-center gap-1 text-center">
            <span className="universal-body-l text-deep-blue font-[var(--font-aptos)]">
              <span className="hidden lg:inline">
                Drag your file here or click to upload
              </span>
              <span className="lg:hidden">Click to upload file</span>
            </span>
            <span className="universal-body-s text-ac-gray">
              PDF, DOC, or DOCX — max 5MB
            </span>
          </div>
          <CTA
            as="button"
            variant="secondary"
            size="small"
            label="Browse File"
            disabled={disabled}
            onClick={() => inputRef.current?.click()}
          />
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        className="sr-only"
        onChange={handleInputChange}
        disabled={disabled}
        aria-hidden
        tabIndex={-1}
      />

      <FieldError message={error} />
    </div>
  );
}
