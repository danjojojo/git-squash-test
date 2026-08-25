import { type NextRequest, NextResponse } from "next/server";
import { rest } from "@/lib/rest/client";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("files");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const id = await rest.uploadJobApplicationMedia(file);
    return NextResponse.json({ id });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
