"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { CheckCircle } from "lucide-react";
import { Controller } from "react-hook-form";
import { CTA } from "@/components/shared/CTA";
import { resolveLinkUrl } from "@/lib/url.util";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { useContactForm } from "@/hooks/useContactForm";
import { FieldError } from "@/components/form/FieldError";
import { DropdownFilter } from "@/components/ui/dropdown-filter";
import { useShowRecaptchaBadge } from "@/hooks/useShowRecaptchaBadge";
import { inquiryTypeOptions } from "@/lib/constants/contact-us.constants";
import type { ContactFormProps } from "@/types/form/contact-us.types";

const inputClass = (hasError: boolean) =>
  cn(
    "w-full border border-light-gray bg-white px-[17px] py-[13px] universal-body-m text-deep-blue placeholder:text-deep-blue/50 outline-none focus:border-deep-blue transition-colors [&:-webkit-autofill]:shadow-[0_0_0_1000px_white_inset] [&:-webkit-autofill]:[-webkit-text-fill-color:#10173b] disabled:cursor-not-allowed disabled:opacity-50",
    hasError && "border-dark-orange focus:border-dark-orange"
  );

export function ContactForm({
  title,
  subtitle,
  ctaLabel,
  privacyPolicyLink,
  termsAndConditionLink,
}: ContactFormProps) {
  const {
    errors,
    control,
    submitted,
    submitError,
    isSubmitting,
    onSubmit,
    register,
    handleSubmit,
    onInvalid,
    handleSendAnother,
  } = useContactForm();

  useShowRecaptchaBadge(true);

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center gap-6 py-16 text-center">
        <CheckCircle className="text-ayala-blue size-16" strokeWidth={1.5} />
        <div className="flex flex-col gap-3">
          <h2 className="mobile-heading-xxs lg:desktop-heading-xxs text-deep-blue">
            Message Sent!
          </h2>
          <p className="universal-body-l text-charcoal-gray max-w-[480px]">
            Thank you for reaching out. Our team will get back to you within 24
            business hours.
          </p>
        </div>
        <CTA
          as="button"
          variant="primary"
          label="Send Another Inquiry"
          onClick={handleSendAnother}
        />
      </div>
    );
  }

  return (
    <GSAPFade
      flow="fade-to-top"
      stagger={0.2}
      className="flex flex-col gap-8 lg:gap-10"
    >
      {/* Heading */}
      <div className="fade-to-top flex flex-col gap-4 lg:gap-6">
        <h2 className="mobile-heading-xxs lg:desktop-heading-xxs text-deep-blue">
          {title}
        </h2>
        {subtitle && (
          <p className="text-charcoal-gray text-[18px] leading-[1.2] font-[var(--font-aptos)] tracking-[-0.9px] lg:text-[24px] lg:tracking-[-1.2px]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit, onInvalid)}
        className="fade-to-top"
        noValidate
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-8">
          {/* Complete Name */}
          <div id="contact-field-completeName" className="flex flex-col gap-2">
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
              className={inputClass(!!errors.completeName)}
              aria-invalid={!!errors.completeName}
              disabled={isSubmitting}
            />
            <FieldError message={errors.completeName?.message} />
          </div>

          {/* Email Address */}
          <div id="contact-field-emailAddress" className="flex flex-col gap-2">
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
              className={inputClass(!!errors.emailAddress)}
              aria-invalid={!!errors.emailAddress}
              disabled={isSubmitting}
            />
            <FieldError message={errors.emailAddress?.message} />
          </div>

          {/* Mobile Number */}
          <div id="contact-field-mobileNumber" className="flex flex-col gap-2">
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
              className={inputClass(!!errors.mobileNumber)}
              aria-invalid={!!errors.mobileNumber}
              disabled={isSubmitting}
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
              type="text"
              placeholder="linkedin.com/in/yourprofile"
              className={inputClass(false)}
              disabled={isSubmitting}
            />
          </div>

          {/* Inquiry Type */}
          <div id="contact-field-inquiryType" className="lg:col-span-2">
            <Controller
              control={control}
              name="inquiryType"
              render={({ field }) => (
                <DropdownFilter
                  label={
                    <>
                      Inquiry Type{" "}
                      <span className="text-ac-orange" aria-hidden>
                        *
                      </span>
                    </>
                  }
                  options={inquiryTypeOptions}
                  value={field.value ?? ""}
                  onChange={(val) => field.onChange(val)}
                  placeholder="Select your inquiry type"
                  className="w-full"
                  error={!!errors.inquiryType}
                  helperText={errors.inquiryType?.message}
                />
              )}
            />
          </div>

          {/* Message */}
          <div
            id="contact-field-message"
            className="flex flex-col gap-2 lg:col-span-2"
          >
            <label className="text-deep-blue text-[18px] leading-[1.4] font-[var(--font-aptos)] lg:text-[20px]">
              Message{" "}
              <span className="text-ac-orange" aria-hidden>
                *
              </span>
            </label>
            <textarea
              {...register("message")}
              rows={7}
              placeholder="Tell us about your logistics needs..."
              className={`${inputClass(!!errors.message)} resize-none`}
              aria-invalid={!!errors.message}
              disabled={isSubmitting}
            />
            <FieldError message={errors.message?.message} />
          </div>

          {/* Consent */}
          <div id="contact-field-consent" className="lg:col-span-2">
            <label className="flex cursor-pointer items-start gap-4">
              <div className="relative mt-[3px] size-4 shrink-0">
                <input
                  {...register("consent")}
                  type="checkbox"
                  className="peer absolute inset-0 size-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                  aria-invalid={!!errors.consent}
                  disabled={isSubmitting}
                />
                <div
                  className={cn(
                    "border-light-gray peer-checked:border-ayala-blue peer-checked:bg-ayala-blue peer-focus:border-deep-blue peer-checked:peer-focus:border-deep-blue pointer-events-none size-4 rounded-[2px] border bg-white transition-colors",
                    !!errors.consent &&
                      "border-dark-orange peer-focus:border-dark-orange peer-checked:peer-focus:border-dark-orange"
                  )}
                />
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
                  href={resolveLinkUrl(privacyPolicyLink) ?? "#"}
                  target={privacyPolicyLink?.newTab ? "_blank" : undefined}
                  rel={
                    privacyPolicyLink?.newTab
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="text-ayala-blue underline underline-offset-2 hover:opacity-80"
                >
                  Privacy Policy
                </Link>
                {/* Client requested that if T&C is not set in CMS, it should not be displayed */}
                {resolveLinkUrl(termsAndConditionLink) !== "#" && (
                  <>
                    {" "}
                    and{" "}
                    <Link
                      href={resolveLinkUrl(termsAndConditionLink)}
                      target={
                        termsAndConditionLink?.newTab ? "_blank" : undefined
                      }
                      rel={
                        termsAndConditionLink?.newTab
                          ? "noopener noreferrer"
                          : undefined
                      }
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
            <FieldError
              message={
                resolveLinkUrl(termsAndConditionLink) === "#"
                  ? errors.consent?.message?.replace(
                      " and Terms and Conditions",
                      ""
                    )
                  : errors.consent?.message
              }
            />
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
              label={isSubmitting ? "Sending…" : (ctaLabel ?? "Send Message")}
              disabled={isSubmitting}
            />
          </div>
        </div>
      </form>
    </GSAPFade>
  );
}
