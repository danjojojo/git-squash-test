"use client";

import Link from "next/link";
import { CheckCircle } from "lucide-react";
import { Controller } from "react-hook-form";
import { CTA } from "@/components/shared/CTA";
import { FieldError } from "@/components/form/FieldError";
import { FileUpload } from "@/components/form/FileUpload";
import { useJobApplication } from "@/hooks/useJobApplication";
import { useShowRecaptchaBadge } from "@/hooks/useShowRecaptchaBadge";
import type { JobApplicationFormProps } from "@/types/careers/job-application-form.types";

const inputClass =
  "w-full border border-light-gray bg-white px-[17px] py-[13px] universal-body-m text-deep-blue placeholder:text-deep-blue/50 outline-none focus:border-deep-blue transition-colors [&:-webkit-autofill]:shadow-[0_0_0_1000px_white_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#10173b] disabled:cursor-not-allowed disabled:opacity-50";

export function JobApplicationForm({
  jobPostingId,
  privacyPolicyHref,
  termsHref,
}: JobApplicationFormProps) {
  const {
    submitted,
    handleSubmit,
    onSubmit,
    register,
    errors,
    control,
    onInvalid,
    submitError,
    isSubmitting,
  } = useJobApplication(jobPostingId);

  useShowRecaptchaBadge(true);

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
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-8">
        {/* Complete Name */}
        <div
          id="job-field-completeName"
          className="col-span-2 flex flex-col gap-2 lg:col-span-1"
        >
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
            disabled={isSubmitting}
          />
          <FieldError message={errors.completeName?.message} />
        </div>

        {/* Email Address */}
        <div
          id="job-field-emailAddress"
          className="col-span-2 flex flex-col gap-2 lg:col-span-1"
        >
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
            disabled={isSubmitting}
          />
          <FieldError message={errors.emailAddress?.message} />
        </div>

        {/* Mobile Number */}
        <div
          id="job-field-mobileNumber"
          className="col-span-2 flex flex-col gap-2 lg:col-span-1"
        >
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
            disabled={isSubmitting}
          />
          <FieldError message={errors.mobileNumber?.message} />
        </div>

        {/* LinkedIn Profile */}
        <div className="col-span-2 flex flex-col gap-2 lg:col-span-1">
          <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
            LinkedIn Profile
          </label>
          <input
            {...register("linkedInProfile")}
            type="url"
            placeholder="linkedin.com/in/yourprofile"
            className={inputClass}
            disabled={isSubmitting}
          />
          <FieldError message={errors.linkedInProfile?.message} />
        </div>

        {/* Resume */}
        <div id="job-field-resume" className="col-span-2">
          <Controller
            control={control}
            name="resume"
            render={({ field }) => (
              <FileUpload
                label="Resume"
                required
                error={errors.resume?.message}
                value={field.value as File | undefined}
                onChange={field.onChange}
                disabled={isSubmitting}
              />
            )}
          />
        </div>

        {/* Cover Letter */}
        <div id="job-field-coverLetter" className="col-span-2">
          <Controller
            control={control}
            name="coverLetter"
            render={({ field }) => (
              <FileUpload
                label="Cover Letter"
                error={errors.coverLetter?.message}
                value={field.value as File | undefined}
                onChange={field.onChange}
                disabled={isSubmitting}
              />
            )}
          />
        </div>

        {/* Consent: Privacy Policy */}
        <div id="job-field-consentPrivacy" className="col-span-2">
          <label className="flex cursor-pointer items-start gap-4">
            <div className="relative mt-[3px] size-4 shrink-0">
              <input
                {...register("consentPrivacy")}
                type="checkbox"
                className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                aria-invalid={!!errors.consentPrivacy}
                disabled={isSubmitting}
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
              </Link>
              {termsHref !== "#" && (
                <>
                  {" "}
                  and{" "}
                  <Link
                    href={termsHref}
                    className="text-ayala-blue underline underline-offset-2 hover:opacity-80"
                  >
                    Terms and Conditions
                  </Link>
                </>
              )}
              .{" "}
              <span className="text-ac-orange" aria-hidden>
                *
              </span>
            </span>
          </label>
          <FieldError message={errors.consentPrivacy?.message} />
        </div>

        {/* Consent: Accuracy */}
        <div id="job-field-consentAccuracy" className="col-span-2">
          <label className="flex cursor-pointer items-start gap-4">
            <div className="relative mt-[3px] size-4 shrink-0">
              <input
                {...register("consentAccuracy")}
                type="checkbox"
                className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                aria-invalid={!!errors.consentAccuracy}
                disabled={isSubmitting}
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
        <div className="col-span-2 flex flex-col items-end gap-3">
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
