"use server";

import { createContactUs } from "@/services/contact-us.service";
import {
  contactUsSchema,
  type ContactUsFormValues,
} from "@/schemas/contact-us.schema";

export async function submitContactUs(
  data: ContactUsFormValues
): Promise<{ success: boolean; error?: string }> {
  const validated = contactUsSchema.safeParse(data);

  if (!validated.success) {
    return {
      success: false,
      error: "Invalid form data. Please check your inputs.",
    };
  }

  const {
    completeName,
    emailAddress,
    mobileNumber,
    linkedInProfile,
    inquiryType,
    message,
  } = validated.data;

  try {
    await createContactUs({
      completeName,
      emailAddress,
      mobileNumber,
      linkedInProfile,
      inquiryType,
      message,
    });
    return { success: true };
  } catch {
    return { success: false, error: "Failed to submit. Please try again." };
  }
}
