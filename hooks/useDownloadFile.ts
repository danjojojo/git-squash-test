// hooks/useDownloadFile.ts
"use client";
import { useCallback, useState } from "react";

interface UseDownloadFileOptions {
  onError?: (error: Error) => void;
}

export function useDownloadFile(options?: UseDownloadFileOptions) {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadFile = useCallback(
    async (fileUrl: string, fileName?: string) => {
      if (!fileUrl) return;

      setIsDownloading(true);

      try {
        const response = await fetch(fileUrl);

        if (!response.ok) {
          throw new Error(`Failed to fetch file: ${response.status}`);
        }

        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = fileName || fileUrl.split("/").pop() || "download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(objectUrl);
      } catch (error) {
        // Fallback: open in a new tab if fetch/blob approach fails
        // (e.g. CORS restrictions on the file host)
        window.open(fileUrl, "_blank", "noopener,noreferrer");
        options?.onError?.(error as Error);
      } finally {
        setIsDownloading(false);
      }
    },
    [options]
  );

  return { downloadFile, isDownloading };
}
