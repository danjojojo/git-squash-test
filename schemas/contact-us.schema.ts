import { z } from "zod";
import { Enum_Contactussubmission_Inquirytype } from "@/lib/graphql/generated/graphql";
import { inquiryTypeOptions } from "@/lib/constants/contact-us.constants";

const inquiryTypeValues = inquiryTypeOptions.map((o) => o.value) as [
  Enum_Contactussubmission_Inquirytype,
  ...Enum_Contactussubmission_Inquirytype[],
];

export const contactUsSchema = z.object({
  completeName: z.string().min(1, "Complete name is required"),
  emailAddress: z
    .string()
    .min(1, "Email address is required")
    .email("Invalid email address"),
  mobileNumber: z.string().min(1, "Mobile number is required"),
  linkedInProfile: z.string().optional(),
  inquiryType: z.preprocess(
    (val) => (val === "" ? undefined : val),
    z.enum(inquiryTypeValues, {
      required_error: "Inquiry type is required",
    })
  ),
  message: z.string().min(1, "Message is required"),
  consent: z
    .boolean()
    .refine(
      (val) => val === true,
      "You must agree to the Privacy Policy and Terms and Conditions"
    ),
});

export type ContactUsFormValues = z.infer<typeof contactUsSchema>;
