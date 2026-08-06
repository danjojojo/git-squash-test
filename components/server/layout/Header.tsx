import { getHeader } from "@/services/layout.service";
import { HeaderClient } from "@/components/client/header/HeaderClient";

export async function Header() {
  const { header, services, industries } = await getHeader();

  if (!header) return null;

  return (
    <HeaderClient header={header} services={services} industries={industries} />
  );
}
