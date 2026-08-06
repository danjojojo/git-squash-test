import { Resources } from "@/components/client/section/Resources";
import { Overline } from "@/components/shared/Overline";
import { ResourcesProps } from "@/types/sections/resources.types";

export function ResourcesSection({ data }: ResourcesProps) {
  if (!data) return null;
  const { text } = data;

  return (
    <section className="bg-ac-white w-full">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-center px-4 pt-10 pb-5 lg:items-center lg:gap-20 lg:px-10 lg:py-20">
        <div className="flex flex-col items-start gap-6 lg:items-center">
          <Overline text={text?.overline} variant="dark" />
          <h2 className="text-deep-blue lg:desktop-heading-m mobile-heading-m">
            {text?.title}
          </h2>
        </div>
      </div>
      <Resources data={data} />
    </section>
  );
}
