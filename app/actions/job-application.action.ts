"use server";

import { graphql } from "@/lib/graphql/client";
import { uploadJobApplication } from "@/services/upload.service";
import { isJobPostingOpen } from "@/services/careers.service";
import { CREATE_JOB_APPLICATION } from "@/lib/graphql/mutations/jobApplicationMutation";
import type {
  ApplicationFormMutation,
  ApplicationFormMutationVariables,
} from "@/lib/graphql/generated/graphql";

interface SubmitJobApplicationPayload {
  completeName: string;
  emailAddress: string;
  mobileNumber: string;
  linkedInProfile?: string;
  resume: File;
  coverLetter?: File;
  jobPostingId: string;
}

type SubmitJobApplicationResult =
  { success: true } | { success: false; error: string };

export async function submitJobApplication(
  payload: SubmitJobApplicationPayload
): Promise<SubmitJobApplicationResult> {
  try {
    // Check if job posting is open first, before uploading files
    const open = await isJobPostingOpen(payload.jobPostingId);

    if (!open) {
      return {
        success: false,
        error:
          "Applications for this position are now closed. Please check back for future openings.",
      };
    }

    // Upload files only after confirming the job posting is open
    const [resumeId, coverLetterId] = await Promise.all([
      uploadJobApplication(payload.resume),
      payload.coverLetter
        ? uploadJobApplication(payload.coverLetter)
        : Promise.resolve(undefined),
    ]);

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
          resume: resumeId,
          coverLetter: coverLetterId ?? null,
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
