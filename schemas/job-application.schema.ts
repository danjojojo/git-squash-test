import { z } from "zod";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const ACCEPTED_FILE_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const fileSchema = z
  .instanceof(File, { message: "Please upload a file" })
  .refine((f) => f.size <= MAX_FILE_SIZE, "File size must be less than 5MB")
  .refine(
    (f) => ACCEPTED_FILE_TYPES.includes(f.type),
    "Only PDF, DOC, or DOCX files are accepted",
  );

export const jobApplicationSchema = z.object({
  completeName: z.string().min(1, "Complete name is required"),
  emailAddress: z
    .string()
    .min(1, "Email address is required")
    .pipe(z.email("Invalid email address")),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  linkedInProfile: z.string().optional(),
  resume: fileSchema,
  coverLetter: fileSchema.optional(),
  consentPrivacy: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must agree to the Privacy Policy and Terms and Conditions",
    ),
  consentAccuracy: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must certify that all information is true and correct",
    ),
});

export type JobApplicationFormValues = z.infer<typeof jobApplicationSchema>;
