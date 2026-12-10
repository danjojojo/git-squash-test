import { Credentials } from "@/components/client/section/Credentials";
import type { CredentialsProps } from "@/types/sections/credentials.types";

export function CredentialsSection({ data }: CredentialsProps) {
  return <Credentials data={data} />;
}
