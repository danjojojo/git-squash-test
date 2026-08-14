import { rest } from "@/lib/rest/client";

export async function uploadMedia(file: File): Promise<number> {
  return rest.uploadStrapiMedia(file);
}

export async function uploadJobApplication(file: File): Promise<number> {
  return rest.uploadJobApplicationMedia(file);
}
