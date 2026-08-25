export interface SubmitJobApplicationPayload {
  completeName: string;
  emailAddress: string;
  mobileNumber: string;
  linkedInProfile?: string;
  resumeId: number;
  coverLetterId?: number;
  jobPostingId: string;
}

export type SubmitJobApplicationResult =
  { success: true } | { success: false; error: string };
