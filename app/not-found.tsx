import { QuickLinks } from "@/components/client/not-found/QuickLinks";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";
import { getNotFoundPage } from "@/services/layout.service";

export default async function NotFound() {
  const notFoundData = await getNotFoundPage();

  return (
    <main className="flex flex-1 flex-col">
      <SecondaryHero
        overline={notFoundData?.header?.overline}
        title={notFoundData?.header?.title}
        subtitle={notFoundData?.header?.subtitle}
        cta={notFoundData?.cta}
        breadcrumbs={[{ label: notFoundData?.header?.title }]}
        variant="dark-blue"
      />
      <QuickLinks
        data={notFoundData?.quickLinks}
        backgroundImageUrl={notFoundData?.quickLinks?.featuredImage?.url || ""}
      />
    </main>
  );
}
