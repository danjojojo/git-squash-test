import { rest } from "@/lib/rest/client";

export async function uploadFile(file: File): Promise<number> {
  return rest.upload(file);
}
