export async function uploadJobApplication(file: File): Promise<number> {
  const formData = new FormData();
  formData.append("files", file);

  const response = await fetch("/api/upload/job-application", {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  const data = await response.json();
  if (typeof data.id !== "number") {
    throw new Error("Upload response missing media ID");
  }
  return data.id;
}
