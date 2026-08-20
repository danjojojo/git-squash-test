import { z } from "zod";
import { Enum_Contactussubmission_Inquirytype } from "@/lib/graphql/generated/graphql";

const inquiryTypeValues: [
  Enum_Contactussubmission_Inquirytype,
  ...Enum_Contactussubmission_Inquirytype[],
] = [
  "Corporate_Communications_and_Media_Inquiry",
  "Customer_Service_and_Feedback",
  "Human_Resources_Inquiry",
  "Logistics_Solutions_Inquiry",
  "Vendor_and_Trucker_Accreditation",
];

export const contactUsSchema = z.object({
  completeName: z.string().min(1, "Complete name is required"),
  emailAddress: z
    .string()
    .min(1, "Email address is required")
    .email("Invalid email address"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  linkedInProfile: z.string().optional(),
  inquiryType: z.enum(inquiryTypeValues, {
    required_error: "Inquiry type is required",
  }),
  message: z.string().min(1, "Message is required"),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must agree to the Privacy Policy and Terms and Conditions"
    ),
});

export type ContactUsFormValues = z.infer<typeof contactUsSchema>;
