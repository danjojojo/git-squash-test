import { getFooter } from "@/services/layout.service";
import { FooterClient } from "@/components/client/footer/FooterClient";

export async function Footer() {
  const { footer, socials } = await getFooter();

  if (!footer) return null;

  return <FooterClient footer={footer} socials={socials} />;
}
