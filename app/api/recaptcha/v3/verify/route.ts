import { NextRequest, NextResponse } from "next/server";
import type {
  SiteverifyResponse,
  VerifyRecaptchaRequestBody,
} from "@/types/recaptcha/recaptcha.types";
import { RECAPTCHA_SITEVERIFY_URL } from "@/lib/constants/recaptcha.constants";

export async function POST(request: NextRequest) {
  try {
    const secretKey = process.env.RECAPTCHA_V3_SECRET_KEY;
    const body: VerifyRecaptchaRequestBody = await request.json();
    const { token, action } = body;

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Token is required" },
        { status: 400 }
      );
    }

    if (!action) {
      return NextResponse.json(
        { success: false, error: "Action is required" },
        { status: 400 }
      );
    }

    if (!secretKey) {
      console.error("Missing reCAPTCHA secret key");
      return NextResponse.json(
        { success: false, error: "Server configuration error" },
        { status: 500 }
      );
    }

    const response = await fetch(RECAPTCHA_SITEVERIFY_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: secretKey,
        response: token,
      }).toString(),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("reCAPTCHA verification failed:", errorData);
      return NextResponse.json(
        { success: false, error: "Failed to verify reCAPTCHA token" },
        { status: response.status }
      );
    }

    const data: SiteverifyResponse = await response.json();

    if (!data.success) {
      console.warn("reCAPTCHA verification returned success=false", {
        errorCodes: data.error_codes,
      });
      return NextResponse.json({
        success: false,
        score: data.score,
        reasons: data.error_codes ?? [],
      });
    }

    // Validate that the action matches
    if (data.action !== action) {
      console.warn("reCAPTCHA action mismatch", {
        expected: action,
        received: data.action,
      });
      return NextResponse.json({
        success: false,
        error: "Action mismatch",
        score: data.score,
      });
    }

    // Score < 0.5 means likely bot
    const isValid = data.score >= 0.5;

    return NextResponse.json({
      success: isValid,
      score: data.score,
    });
  } catch (error) {
    console.error("Error verifying reCAPTCHA:", error);
    return NextResponse.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
