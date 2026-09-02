import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const secret = req.headers.get("x-webhook-secret");
  if (secret !== process.env.STRAPI_WEBHOOK_SECRET) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const body = await req.json();
  const { uid } = body;

  const tagMap: Record<string, string> = {
    // COLLECTION TYPES
    "api::brand.brand": "brands",
    "api::certification.certification": "certifications",
    "api::industry.industry": "industries",
    "api::job-posting.job-posting": "job-postings",
    "api::job-postings-category.job-postings-category":
      "job-posting-categories",
    "api::job-postings-employment-type.job-postings-employment-type":
      "job-postings-employment-types",
    "api::job-postings-seniority-level.job-postings-seniority-level":
      "job-postings-seniority-levels",
    "api::officer.officer": "officers",
    "api::office.office": "offices",
    "api::offices-type:offices-type": "offices-types",
    "api::page.page": "pages",
    "api::resource.resource": "resources",
    "api::service.service": "services",
    "api::story.story": "stories",
    "api::stories-category.stories-category": "stories-categories",
    "api::stories-type.stories-type": "stories-types",
    "api::testimonial.testimonial": "testimonials",

    // SINGLE TYPES
    "api::not-found-page.not-found-page": "not-found-page",
    "api::contact-info.contact-info": "contact-info",
    "api::footer.footer": "footer",
    "api::header.header": "header",
    "api::job-posting-form.job-posting-form": "job-posting-form",
    "api::site-setting.site-setting": "site-settings",
    "api::social.social": "socials",
    "api::map.map": "map",
    "api::cookie-consent.cookie-consent": "cookie-consent"
  };

  const tag = tagMap[uid];
  if (tag) {
    revalidateTag(tag, { expire: 0 });
    return NextResponse.json({ revalidated: true, tag });
  }

  return NextResponse.json({ revalidated: false, message: "No matching tag" });
}
