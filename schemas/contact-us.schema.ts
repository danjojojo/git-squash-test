import { z } from "zod";

export const contactUsSchema = z.object({
  completeName: z.string().min(1, "Complete name is required"),
  emailAddress: z
    .string()
    .min(1, "Email address is required")
    .email("Invalid email address"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  linkedInProfile: z.string().optional(),
  serviceOfInterest: z.string().optional(),
  message: z.string().min(1, "Message is required"),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must agree to the Privacy Policy and Terms and Conditions",
    ),
});

export type ContactUsFormValues = z.infer<typeof contactUsSchema>;
