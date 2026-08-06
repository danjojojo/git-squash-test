import {
  STRAPI_API_URL,
  STRAPI_MUTATION_TOKEN,
} from "../constants/app.constants";

function createRestClient() {
  const apiUrl = STRAPI_API_URL;
  const mutationToken = STRAPI_MUTATION_TOKEN;

  async function uploadToStrapi(file: File): Promise<number> {
    const formData = new FormData();
    formData.append("files", file);

    const response = await fetch(`${apiUrl}/api/upload`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${mutationToken}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.statusText}`);
    }

    const result = (await response.json()) as Array<{ id: number }>;

    const id = result[0]?.id;
    if (!id) {
      throw new Error("Upload succeeded but no file ID was returned");
    }

    return id;
  }

  return { upload: uploadToStrapi };
}

export const rest = createRestClient();
