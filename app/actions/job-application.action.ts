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

export async function submitJobApplication(
  payload: SubmitJobApplicationPayload
): Promise<SubmitJobApplicationResult> {
  try {
    const open = await isJobPostingOpen(payload.jobPostingId);

    if (!open) {
      return {
        success: false,
        error:
          "Applications for this position are now closed. Please check back for future openings.",
      };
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
