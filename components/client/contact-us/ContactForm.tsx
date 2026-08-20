"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle } from "lucide-react";
import { CTA } from "@/components/shared/CTA";
import { submitContactUs } from "@/app/actions/contact-us.action";
import {
  contactUsSchema,
  type ContactUsFormValues,
} from "@/schemas/contact-us.schema";
import { GSAPFade } from "@/components/shared/GSAPFade";
import { DropdownFilter } from "@/components/ui/dropdown-filter";
import { Enum_Contactussubmission_Inquirytype } from "@/lib/graphql/generated/graphql";

interface ContactFormProps {
  title: string;
  subtitle?: string | null;
  ctaLabel?: string | null;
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

export function ContactForm({
  title,
  subtitle,
  ctaLabel,
  privacyPolicyHref,
  termsHref,
}: ContactFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactUsFormValues>({
    resolver: zodResolver(contactUsSchema),
    defaultValues: { consent: false },
  });

  async function onSubmit(data: ContactUsFormValues) {
    setSubmitError(null);
    const result = await submitContactUs(data);
    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error ?? "Something went wrong. Please try again.");
    }
  }

  function handleSendAnother() {
    reset();
    setSubmitted(false);
    setSubmitError(null);
  }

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
        onSubmit={handleSubmit(onSubmit)}
        className="fade-to-top"
        noValidate
      >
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
              type="text"
              placeholder="linkedin.com/in/yourprofile"
              className={inputClass}
            />
          </div>

          {/* Inquiry Type */}
          <div className="lg:col-span-2">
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
                  options={[
                    { value: "Logistics_Solutions_Inquiry", label: "Logistics Solutions Inquiry" },
                    { value: "Vendor_and_Trucker_Accreditation", label: "Vendor & Trucker Accreditation" },
                    { value: "Corporate_Communications_and_Media_Inquiry", label: "Corporate Communications & Media Inquiry" },
                    { value: "Human_Resources_Inquiry", label: "Human Resources Inquiry" },
                    { value: "Customer_Service_and_Feedback", label: "Customer Service & Feedback" },
                  ]}
                  value={field.value ?? ""}
                  onChange={(val) => field.onChange(val as Enum_Contactussubmission_Inquirytype)}
                  placeholder="Select your inquiry type"
                  className="w-full"
                  error={!!errors.inquiryType}
                  helperText={errors.inquiryType?.message}
                />
              )}
            />
          </div>

          {/* Message */}
          <div className="flex flex-col gap-2 lg:col-span-2">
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
              className={`${inputClass} resize-none`}
              aria-invalid={!!errors.message}
            />
            <FieldError message={errors.message?.message} />
          </div>

          {/* Consent */}
          <div className="lg:col-span-2">
            <label className="flex cursor-pointer items-start gap-4">
              <div className="relative mt-[3px] size-4 shrink-0">
                <input
                  {...register("consent")}
                  type="checkbox"
                  className="peer absolute inset-0 size-full cursor-pointer opacity-0"
                  aria-invalid={!!errors.consent}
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
            <FieldError message={errors.consent?.message} />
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
