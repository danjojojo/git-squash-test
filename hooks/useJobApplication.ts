"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  jobApplicationSchema,
  type JobApplicationFormValues,
} from "@/schemas/job-application.schema";
import { submitJobApplication } from "@/app/actions/job-application.action";

export function useJobApplication(jobPostingId: string) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<boolean>(false);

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
