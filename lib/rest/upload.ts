"use server";

import { getRequiredEnv } from "../env.util";
import { normalizeEndpoint } from "../utils";

export async function upload(file: File, endpoint?: string) {
  try {
    const apiUrl = getRequiredEnv("STRAPI_API_URL");
    const mutationToken = getRequiredEnv("STRAPI_MUTATION_TOKEN");

    const formData = new FormData();
    formData.append("files", file);

    const response = await fetch(
      `${apiUrl}/api/${endpoint ? normalizeEndpoint(endpoint) : "upload"}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${mutationToken}`,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
}
