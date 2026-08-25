export async function uploadJobApplication(file: File): Promise<number> {
  const formData = new FormData();
  formData.append("files", file);

  const response = await fetch("/api/upload/job-application", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    let message = `Upload failed: ${response.statusText}`;
    try {
      const body = (await response.json()) as { error?: string };
      if (body?.error) {
        message = body.error;
      }
    } catch {
      // ignore JSON parse errors
    }
    throw new Error(message);
  }

  const data = await response.json();
  if (typeof data.id !== "number") {
    throw new Error("Upload response missing media ID");
  }
  return data.id;
}
