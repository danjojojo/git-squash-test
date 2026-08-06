"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle, Upload, X } from "lucide-react";
import { CTA } from "@/components/shared/CTA";
import {
  jobApplicationSchema,
  type JobApplicationFormValues,
} from "@/schemas/job-application.schema";
import { submitJobApplication } from "@/app/actions/job-application.action";

interface JobApplicationFormProps {
  jobPostingId: string;
  privacyPolicyHref: string;
  termsHref: string;
}

const inputClass =
  "w-full border border-light-gray bg-white px-[17px] py-[13px] universal-body-m text-deep-blue placeholder:text-deep-blue/50 outline-none focus:border-deep-blue transition-colors [&:-webkit-autofill]:shadow-[0_0_0_1000px_white_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#10173b]";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="universal-body-s text-dark-orange mt-1" role="alert">
      {message}
    </p>
  );
}

function FileUploadField({
  label,
  required,
  error,
  value,
  onChange,
}: {
  label: string;
  required?: boolean;
  error?: string;
  value?: File;
  onChange: (file: File | undefined) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File | undefined) => {
      onChange(file);
    },
    [onChange],
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile],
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
        <div className="border border-light-gray bg-white px-5 py-4 flex items-center justify-between gap-4">
          <span className="universal-body-m text-deep-blue truncate">
            {value.name}
          </span>
          <button
            type="button"
            onClick={() => handleFile(undefined)}
            className="text-ac-gray hover:text-dark-orange shrink-0 transition-colors"
            aria-label={`Remove ${label}`}
          >
            <X className="size-5" />
          </button>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => inputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
          }}
          className={[
            "border border-dashed bg-white flex flex-col items-center justify-center gap-4 py-10 px-6 cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ayala-blue focus-visible:ring-offset-2",
            isDragging
              ? "border-ayala-blue bg-light-blue"
              : "border-light-gray hover:border-deep-blue",
            error ? "border-dark-orange" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <Upload className="size-8 text-ayala-blue" strokeWidth={1.5} />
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
        aria-hidden
        tabIndex={-1}
      />

      <FieldError message={error} />
    </div>
  );
}

export function JobApplicationForm({
  jobPostingId,
  privacyPolicyHref,
  termsHref,
}: JobApplicationFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<JobApplicationFormValues>({
    resolver: zodResolver(jobApplicationSchema),
    defaultValues: {
      consentPrivacy: false,
      consentAccuracy: false,
    },
  });

  async function onSubmit(data: JobApplicationFormValues) {
    setSubmitError(null);
    const result = await submitJobApplication({
      completeName: data.completeName,
      emailAddress: data.emailAddress,
      mobileNumber: data.mobileNumber,
      linkedInProfile: data.linkedInProfile,
      resume: data.resume,
      coverLetter: data.coverLetter,
      jobPostingId,
    });
    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
        <CheckCircle className="text-ayala-blue size-16" strokeWidth={1.5} />
        <div className="flex flex-col gap-3">
          <h3 className="mobile-heading-xxs lg:desktop-heading-xxs text-deep-blue">
            Application Submitted!
          </h3>
          <p className="universal-body-l text-charcoal-gray max-w-[480px]">
            Thank you for your interest. Our team will review your application
            and reach out to you within 5&ndash;7 business days.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-8">
        {/* Complete Name */}
        <div className="flex flex-col gap-2">
          <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
            Complete Name{" "}
            <span className="text-ac-orange" aria-hidden>
              *
            </span>
          </label>
          <input
            {...register("completeName")}
            type="text"
            placeholder="Juan dela Cruz"
            className={inputClass}
            aria-invalid={!!errors.completeName}
          />
          <FieldError message={errors.completeName?.message} />
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-2">
          <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
            Email Address{" "}
            <span className="text-ac-orange" aria-hidden>
              *
            </span>
          </label>
          <input
            {...register("emailAddress")}
            type="email"
            placeholder="juan@email.com"
            className={inputClass}
            aria-invalid={!!errors.emailAddress}
          />
          <FieldError message={errors.emailAddress?.message} />
        </div>

        {/* Mobile Number */}
        <div className="flex flex-col gap-2">
          <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
            Mobile Number{" "}
            <span className="text-ac-orange" aria-hidden>
              *
            </span>
          </label>
          <input
            {...register("mobileNumber")}
            type="tel"
            placeholder="+63 9XX XXX XXXX"
            className={inputClass}
            aria-invalid={!!errors.mobileNumber}
          />
          <FieldError message={errors.mobileNumber?.message} />
        </div>

        {/* LinkedIn Profile */}
        <div className="flex flex-col gap-2">
          <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
            LinkedIn Profile
          </label>
          <input
            {...register("linkedInProfile")}
            type="url"
            placeholder="linkedin.com/in/yourprofile"
            className={inputClass}
          />
          <FieldError message={errors.linkedInProfile?.message} />
        </div>

        {/* Resume */}
        <Controller
          control={control}
          name="resume"
          render={({ field }) => (
            <FileUploadField
              label="Resume"
              required
              error={errors.resume?.message}
              value={field.value as File | undefined}
              onChange={field.onChange}
            />
          )}
        />

        {/* Cover Letter */}
        <Controller
          control={control}
          name="coverLetter"
          render={({ field }) => (
            <FileUploadField
              label="Cover Letter"
              error={errors.coverLetter?.message}
              value={field.value as File | undefined}
              onChange={field.onChange}
            />
          )}
        />

        {/* Consent: Privacy Policy */}
        <div className="lg:col-span-2">
          <label className="flex cursor-pointer items-start gap-4">
            <div className="relative mt-[3px] size-4 shrink-0">
              <input
                {...register("consentPrivacy")}
                type="checkbox"
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                aria-invalid={!!errors.consentPrivacy}
              />
              <div className="border-light-gray peer-checked:border-ayala-blue peer-checked:bg-ayala-blue pointer-events-none size-4 rounded-[2px] border bg-white transition-colors" />
              <svg
                className="pointer-events-none absolute inset-0 m-auto hidden size-2.5 text-white peer-checked:block"
                viewBox="0 0 10 8"
                fill="none"
                aria-hidden
              >
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="universal-body-m text-charcoal-gray">
              I have read and agreed to the{" "}
              <Link
                href={privacyPolicyHref}
                className="text-ayala-blue underline underline-offset-2 hover:opacity-80"
              >
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link
                href={termsHref}
                className="text-ayala-blue underline underline-offset-2 hover:opacity-80"
              >
                Terms and Conditions
              </Link>
              .{" "}
              <span className="text-ac-orange" aria-hidden>
                *
              </span>
            </span>
          </label>
          <FieldError message={errors.consentPrivacy?.message} />
        </div>

        {/* Consent: Accuracy */}
        <div className="lg:col-span-2">
          <label className="flex cursor-pointer items-start gap-4">
            <div className="relative mt-[3px] size-4 shrink-0">
              <input
                {...register("consentAccuracy")}
                type="checkbox"
                className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                aria-invalid={!!errors.consentAccuracy}
              />
              <div className="border-light-gray peer-checked:border-ayala-blue peer-checked:bg-ayala-blue pointer-events-none size-4 rounded-[2px] border bg-white transition-colors" />
              <svg
                className="pointer-events-none absolute inset-0 m-auto hidden size-2.5 text-white peer-checked:block"
                viewBox="0 0 10 8"
                fill="none"
                aria-hidden
              >
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="universal-body-m text-charcoal-gray">
              I certify that all information provided are true and correct.{" "}
              <span className="text-ac-orange" aria-hidden>
                *
              </span>
            </span>
          </label>
          <FieldError message={errors.consentAccuracy?.message} />
        </div>

        {/* Submit */}
        <div className="flex flex-col items-center gap-3 lg:col-span-2 lg:items-end">
          {submitError && (
            <p
              className="universal-body-s text-dark-orange w-full"
              role="alert"
            >
              {submitError}
            </p>
          )}
          <CTA
            as="button"
            htmlType="submit"
            variant="primary"
            label={isSubmitting ? "Submitting…" : "Submit Application"}
            disabled={isSubmitting}
          />
        </div>
      </div>
    </form>
  );
}
