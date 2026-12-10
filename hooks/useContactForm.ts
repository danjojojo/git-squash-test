"use client";

import { useState } from "react";
import {
  contactUsSchema,
  type ContactUsFormValues,
} from "@/schemas/contact-us.schema";
import { useAnchorScroll } from "./useAnchorScroll";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, type FieldErrors } from "react-hook-form";
import { useRecaptchaV3 } from "@/contexts/recaptcha-v3.context";
import { submitContactUs } from "@/app/actions/contact-us.action";
import { CONTACT_US_ACTION } from "@/lib/constants/recaptcha.constants";

const FIELD_ORDER: (keyof ContactUsFormValues)[] = [
  "completeName",
  "emailAddress",
  "mobileNumber",
  "inquiryType",
  "message",
  "consent",
];

export function useContactForm() {
  const { scrollToSection } = useAnchorScroll();
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const { executeRecaptcha, verifyRecaptcha } = useRecaptchaV3();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactUsFormValues>({
    resolver: zodResolver(contactUsSchema),
    defaultValues: { consent: false },
    shouldFocusError: true,
  });

  function onInvalid(fieldErrors: FieldErrors<ContactUsFormValues>) {
    const firstInvalid = FIELD_ORDER.find((field) => fieldErrors[field]);
    if (!firstInvalid) return;
    const sectionId = `contact-field-${firstInvalid}`;
    scrollToSection(sectionId, 24);
  }

  async function validateRecaptcha(): Promise<boolean> {
    const token = await executeRecaptcha(CONTACT_US_ACTION);
    if (!token) {
      setSubmitError("Failed to get reCAPTCHA token");
      return false;
    }

    const recaptchaRes = await verifyRecaptcha(token, CONTACT_US_ACTION);
    if (!recaptchaRes.success) {
      setSubmitError("reCAPTCHA verification failed. Please try again.");
      return false;
    }
    return true;
  }

  async function onSubmit(data: ContactUsFormValues) {
    setSubmitError(null);

    const isHuman = await validateRecaptcha();
    if (!isHuman) return;

    const result = await submitContactUs(data);
    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error ?? "Something went wrong. Please try again.");
    }
    scrollToSection("contact-us");
  }

  function handleSendAnother() {
    reset();
    setSubmitted(false);
    setSubmitError(null);
    scrollToSection("contact-us");
  }

  return {
    errors,
    control,
    submitted,
    submitError,
    isSubmitting,
    register,
    onSubmit,
    onInvalid,
    handleSubmit,
    handleSendAnother,
  };
}
