import { type NextRequest, NextResponse } from "next/server";
import { rest } from "@/lib/rest/client";
import {
  MAX_FILE_SIZE,
  ACCEPTED_FILE_TYPES,
} from "@/lib/constants/job-application.constants";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("files");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: "File size must be less than 5MB" },
        { status: 400 }
      );
    }
    if (!ACCEPTED_FILE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Only PDF, DOC, or DOCX files are accepted" },
        { status: 400 }
      );
    }

    const id = await rest.uploadJobApplicationMedia(file);
    return NextResponse.json({ id });
  } catch (error) {
    console.error("Job application file upload failed:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
