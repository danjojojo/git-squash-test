"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  jobApplicationSchema,
  type JobApplicationFormValues,
} from "@/schemas/job-application.schema";
import {
  submitJobApplication,
  checkJobPostingOpen,
} from "@/app/actions/job-application.action";
import { uploadJobApplication } from "@/services/upload.service";
import { useRecaptchaV3 } from "@/contexts/recaptcha-v3.context";
import { JOB_APPLICATION_ACTION } from "@/lib/constants/recaptcha.constants";

export function useJobApplication(jobPostingId: string) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const { executeRecaptcha, verifyRecaptcha } = useRecaptchaV3();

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

  async function validateRecaptcha(): Promise<boolean> {
    const token = await executeRecaptcha(JOB_APPLICATION_ACTION);
    if (!token) {
      setSubmitError("Failed to get reCAPTCHA token");
      return false;
    }

    const recaptchaRes = await verifyRecaptcha(token, JOB_APPLICATION_ACTION);
    if (!recaptchaRes.success) {
      setSubmitError("reCAPTCHA verification failed. Please try again.");
      return false;
    }
    return true;
  }

  async function onSubmit(data: JobApplicationFormValues) {
    setSubmitError(null);

    const isHuman = await validateRecaptcha();
    if (!isHuman) return;

    const check = await checkJobPostingOpen(jobPostingId);
    if (!check.success) {
      setSubmitError(check.error);
      return;
    }

    let resumeId: number;
    let coverLetterId: number | undefined;
    try {
      [resumeId, coverLetterId] = await Promise.all([
        uploadJobApplication(data.resume),
        data.coverLetter
          ? uploadJobApplication(data.coverLetter)
          : Promise.resolve(undefined),
      ]);
    } catch {
      setSubmitError("Failed to upload files. Please try again.");
      return;
    }

    const result = await submitJobApplication({
      completeName: data.completeName,
      emailAddress: data.emailAddress,
      mobileNumber: data.mobileNumber,
      linkedInProfile: data.linkedInProfile,
      resumeId,
      coverLetterId,
      jobPostingId,
    });
    if (result.success) {
      setSubmitted(true);
    } else {
      setSubmitError(result.error);
    }
  }

  return {
    errors,
    isSubmitting,
    register,
    control,
    handleSubmit,
    onSubmit,
    submitError,
    submitted,
  };
}
