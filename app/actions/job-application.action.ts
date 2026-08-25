"use server";

import { graphql } from "@/lib/graphql/client";
import { isJobPostingOpen } from "@/services/careers.service";
import { CREATE_JOB_APPLICATION } from "@/lib/graphql/mutations/jobApplicationMutation";
import type {
  ApplicationFormMutation,
  ApplicationFormMutationVariables,
} from "@/lib/graphql/generated/graphql";
import type {
  SubmitJobApplicationPayload,
  SubmitJobApplicationResult,
} from "@/types/form/job-application.types";

export async function checkJobPostingOpen(
  jobPostingId: string
): Promise<SubmitJobApplicationResult> {
  const open = await isJobPostingOpen(jobPostingId);
  if (!open) {
    return {
      success: false,
      error:
        "Applications for this position are now closed. Please check back for future openings.",
    };
  }
  return { success: true };
}

export async function submitJobApplication(
  payload: SubmitJobApplicationPayload
): Promise<SubmitJobApplicationResult> {
  try {
    const check = await checkJobPostingOpen(payload.jobPostingId);

    if (!check.success) {
      return check;
    }

    await graphql.mutate<
      ApplicationFormMutation,
      ApplicationFormMutationVariables
    >({
      query: CREATE_JOB_APPLICATION,
      variables: {
        data: {
          completeName: payload.completeName,
          emailAddress: payload.emailAddress,
          linkedInProfile: payload.linkedInProfile ?? null,
          mobileNumber: payload.mobileNumber,
          resume: payload.resumeId,
          coverLetter: payload.coverLetterId ?? null,
          jobPosting: payload.jobPostingId,
        },
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Job application submission failed:", error);
    return {
      success: false,
      error: "Failed to submit application. Please try again.",
    };
  }
}
