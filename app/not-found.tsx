import { QuickLinks } from "@/components/client/not-found/QuickLinks";
import { getNotFoundPage } from "@/services/layout.service";
import { SecondaryHero } from "@/components/client/hero/SecondaryHero";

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
      <QuickLinks data={notFoundData?.quickLinks} />
    </main>
  );
}
